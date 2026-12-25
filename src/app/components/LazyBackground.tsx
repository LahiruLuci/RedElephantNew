'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

// CSS backgrounds have no native lazy loading. Keep the original box and
// transforms, adding only the URL when the visitor approaches the section.
export default function LazyBackground({ src, style }: { src: string; style: CSSProperties }) {
    const ref = useRef<HTMLDivElement>(null);
    const [near, setNear] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setNear(true);
                observer.disconnect();
            }
        }, { rootMargin: '800px' });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return <div ref={ref} aria-hidden="true" style={{
        ...style,
        backgroundImage: near ? `url("${src}")` : undefined,
    }} />;
}
