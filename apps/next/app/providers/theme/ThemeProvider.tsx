'use client';

import { useEffect, useState } from 'react';

import ThemeContext from './ThemeContext';

import type { ReactNode } from 'react';
import type { Theme } from './ThemeContext';

interface ThemeProviderProps {
    children: ReactNode;
}

function isValidTheme(value: string | null): value is Theme {
    return value === 'light' || value === 'dark';
}

function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setThemeState] = useState<Theme>('light');
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        let initialTheme: Theme;

        try {
            const storedTheme = localStorage.getItem('theme');

            if (isValidTheme(storedTheme)) {
                initialTheme = storedTheme;
            } else {
                if (storedTheme !== null) {
                    localStorage.removeItem('theme');
                }

                initialTheme = window.matchMedia(
                    '(prefers-color-scheme: dark)'
                ).matches ? 'dark' : 'light';
            }
        } catch {
            initialTheme = 'light';
        }

        setThemeState(initialTheme);
        setIsInitialized(true);
    }, []);

    useEffect(() => {
        if (!isInitialized) {
            return;
        }

        const isDark = theme === 'dark';

        document.documentElement.classList.toggle('dark', isDark);

        const themeColor = isDark ? '#050816' : '#F8FAFC';
        const themeColorNodes = document.querySelectorAll(
            'meta[name="theme-color"]'
        );

        themeColorNodes.forEach((node, index) => {
            if (index === 0) {
                node.setAttribute('content', themeColor);
                node.removeAttribute('media');
                return;
            }

            node.remove();
        });

        try {
            localStorage.setItem('theme', theme);
        } catch {
            // Ignore localStorage errors.
        }
    }, [theme, isInitialized]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    const toggleTheme = () => {
        setThemeState((currentTheme) =>
            currentTheme === 'dark' ? 'light' : 'dark'
        );
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,
                toggleTheme
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;