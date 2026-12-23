const forms = {
  contact: { subject: 'Subject', message: 'Message' },
  enquiry: { phone: 'Phone', pkg: 'Package', guests: 'Guests', from: 'Arrival Date', to: 'Departure Date', message: 'Message' },
  wedding: { date: 'Proposed Date', guestCount: 'Guest Count', selectedPackage: 'Package Selected', vision: 'Vision' },
  wellness: { intention: 'Intention' },
};

export function validEmail(email: string) {
  return email.length <= 254 && /^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(email);
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value);
}

export function parseEnquiry(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'Invalid form.';
  const body = input as Record<string, unknown>;
  if (body.website) return 'Unable to accept this submission.';
  const type = body.formType;
  if (typeof type !== 'string' || !Object.hasOwn(forms, type)) return 'Unknown form.';
  const formType = type as keyof typeof forms;
  const labels: Record<string,string> = { name: 'Name', email: 'Email', ...forms[formType] };
  const fields: Record<string,string> = {};
  for (const [key, label] of Object.entries(labels)) {
    const value = body[key] ?? '';
    const multiline = key === 'message' || key === 'vision';
    if (typeof value !== 'string' || (!multiline && /[\r\n]/.test(value)) || value.includes('\0')) {
      return 'Invalid field: ' + label;
    }
    const max = multiline ? 4000 : key === 'name' ? 120 : 254;
    if (value.length > max) return label + ' must be at most ' + max + ' characters.';
    fields[label] = value.trim();
  }
  if (!fields.Name || !validEmail(fields.Email)) return 'Provide your name and a valid email.';
  if (formType === 'contact' && (!fields.Subject || !fields.Message)) return 'Provide a subject and message.';
  if (formType === 'wedding' && !fields['Proposed Date']) return 'Choose a wedding date.';
  const today = new Date().toISOString().slice(0, 10);
  for (const date of [fields['Proposed Date'], fields['Arrival Date'], fields['Departure Date']]) {
    if (date && (!validDate(date) || date < today)) return 'Choose a valid date today or later.';
  }
  if (fields["Arrival Date"] && fields["Departure Date"] && fields["Departure Date"] < fields["Arrival Date"]) {
    return 'Departure cannot be before arrival.';
  }
  if (fields.Guests && !/^([1-9]|[1-4]\d|50)$/.test(fields.Guests)) return 'Enter 1 to 50 guests.';
  return { formType, fields };
}
