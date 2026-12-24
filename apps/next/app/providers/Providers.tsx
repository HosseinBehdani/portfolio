'use client';

import ThemeProvider from './theme/ThemeProvider';
import LanguageProvider from './language/LanguageProvider';
import AosProvider from './aos/AosProvider';

import type { ReactNode } from 'react';

interface ProvidersProps {
    children: ReactNode;
}

function Providers({ children }: ProvidersProps) {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <AosProvider>
                    {children}
                </AosProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
}

export default Providers;