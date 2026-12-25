'use client';
import { trackEnquiry } from '../enquiryEvents';

import { useState, useEffect } from 'react';

const WA_NUMBER = '94773157171'; // Sri Lanka country code 94 + local number
const WA_MESSAGE = 'Hello! I found you on your website and I would like to inquire about a tour package.';
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;

export default function WhatsAppButton() {
    const [hovered, setHovered] = useState(false);
    const [pulse, setPulse] = useState(true);

    useEffect(() => {
        // This component mounts once in the shared layout, including on tour pages.
        const onClick = (event: MouseEvent) => {
            if (!(event.target instanceof Element)) return;
            const link = event.target.closest<HTMLAnchorElement>('a[href]');
            if (link?.hostname === 'wa.me') trackEnquiry('whatsapp');
        };
        document.addEventListener('click', onClick, true);
        // Stop pulse after 6 seconds
        const p = setTimeout(() => setPulse(false), 6000);
        return () => {
            clearTimeout(p);
            document.removeEventListener('click', onClick, true);
        };
    }, []);

    return (
        <>
            <style>{`
                @keyframes waPulse {
                    0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.6); }
                    70% { box-shadow: 0 0 0 18px rgba(37,211,102,0); }
                    100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
                }
            `}</style>

            <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                    position: 'fixed',
                    bottom: '28px',
                    right: '28px',
                    zIndex: 9998,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: hovered ? '10px' : '0px',
                    background: '#25D366',
                    /* Phase 6 Step 2: white border edge + stronger drop shadow so the button
                       stands out on dark photos as well as light ones (it used to be a dark,
                       low-contrast circle on dark heroes). */
                    border: '3px solid #FFFFFF',
                    borderRadius: '50px',
                    padding: hovered ? '14px 22px 14px 18px' : '15px',
                    boxShadow: hovered
                        ? '0 12px 40px rgba(37,211,102,0.55), 0 4px 16px rgba(0,0,0,0.28)'
                        : '0 8px 28px rgba(0,0,0,0.35), 0 3px 10px rgba(0,0,0,0.2)',
                    textDecoration: 'none',
                    transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
                    /* Phase 6 Step 2: visible immediately — the old 2-second delay + slide-in
                       fade meant visitors missed it at first. Only the attention pulse remains. */
                    animation: pulse ? 'waPulse 2s ease-out 2.5s 3' : 'none',
                    transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                }}
            >
                {/* WhatsApp SVG icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="26"
                    height="26"
                    fill="white"
                    style={{ flexShrink: 0, display: 'block' }}
                >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>

                {/* Label — slides in on hover */}
                <span style={{
                    fontFamily: 'var(--font-accent, system-ui)',
                    fontSize: '0.94rem',
                    fontWeight: 700,
                    color: 'white',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    overflow: 'hidden',
                    maxWidth: hovered ? '160px' : '0px',
                    opacity: hovered ? 1 : 0,
                    transition: 'max-width 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease',
                    display: 'block',
                }}>
                    Chat with Us
                </span>
            </a>
        </>
    );
}
