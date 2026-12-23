'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { whatsappUrl } from '../whatsapp';

// Reuse the key after an uncertain network response, but never for an edited enquiry.
export function useEnquirySubmission() {
    const pending = useRef(false);
    const retry = useRef<{ body: string; key: string } | null>(null);

    async function submit(form: HTMLFormElement, fields: Record<string, string>) {
        const body = JSON.stringify({ ...fields, website: new FormData(form).get('website') });
        if (retry.current?.body !== body) retry.current = { body, key: crypto.randomUUID() };
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 25000);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Idempotency-Key': retry.current.key },
                body, signal: controller.signal,
            });
            const result = await response.json();
            if (!response.ok || result?.success !== true) {
                return typeof result?.error === 'string' ? result.error : 'Please try again.';
            }
            retry.current = null;
            return null;
        } finally {
            clearTimeout(timer);
        }
    }
    return { pending, submit };
}

export function SpamTrap() {
    return <input name="website" aria-hidden="true" tabIndex={-1} autoComplete="off"
        style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }} />;
}

export function EnquiryError({ message }: { message: string }) {
    const path = usePathname();
    return <span role="alert">{message}{' '}
        <a href={whatsappUrl(path)} target="_blank" rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'underline' }}>Ask on WhatsApp</a>
    </span>;
}
