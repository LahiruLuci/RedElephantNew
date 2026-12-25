// Only fixed event names and form categories. Never include form data or WhatsApp URLs.
type FormSource = 'enquiry' | 'contact' | 'wedding' | 'wellness';

export function trackEnquiry(source: FormSource | 'whatsapp') {
    const tag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    try {
        if (source === 'whatsapp') {
            tag?.('event', 'whatsapp_click');
        } else {
            tag?.('event', 'generate_lead', { form_type: source });
        }
    } catch {
        // Analytics must never interrupt enquiry confirmation or navigation.
    }
}
