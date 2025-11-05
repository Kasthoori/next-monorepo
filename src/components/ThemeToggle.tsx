'use client';

import { useTheme } from "next-themes";

export default function ThemeToggle() {

    const {theme, setTheme} = useTheme();
    const dark = theme === "dark";

    return (
        <button
            onClick={() => setTheme(dark ? 'light' : 'dark')}
            className="rounded-md border px-3 py-1 text-sm"
            aria-label="Toggle Theme"
        >
            {dark ? 'Light' : 'Dark'} Mode
        </button>
    );
}

