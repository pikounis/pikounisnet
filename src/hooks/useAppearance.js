import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

function getInitialAppearance() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') return stored;
    } catch {
        // Storage unavailable (private mode, blocked cookies) - fall back to the system setting
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Light/dark appearance, remembered per visitor and defaulting to the system setting. */
export default function useAppearance() {
    const [appearance, setAppearance] = useState(getInitialAppearance);

    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('dark', appearance === 'dark');
        root.classList.toggle('light', appearance === 'light');
        root.style.colorScheme = appearance;
        try {
            localStorage.setItem(STORAGE_KEY, appearance);
        } catch {
            // Ignore - the choice just won't be remembered
        }
    }, [appearance]);

    const toggle = useCallback(() => setAppearance((a) => (a === 'dark' ? 'light' : 'dark')), []);

    return [appearance, toggle];
}
