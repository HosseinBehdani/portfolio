'use client';

import { useEffect, useState } from 'react';

import fa from '@portfolio/translations/fa';
import en from '@portfolio/translations/en';

import { toEnglishDigits, toPersianDigits } from '@portfolio/utils';

import LanguageContext from './LanguageContext';

import type { ReactNode } from 'react';
import type { Language, LanguageContextValue } from './LanguageContext';

const translations = {
    fa,
    en
};

function setMetaContent(
    attribute: 'name' | 'property',
    key: string,
    content: string
) {
    const selector = `meta[${attribute}="${key}"]`;
    let element = document.head.querySelector(selector);

    if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }

    element.setAttribute('content', content);
}

interface LanguageProviderProps {
    children: ReactNode;
}

function LanguageProvider({ children }: LanguageProviderProps) {
    const [language, setLanguage] = useState<Language>('fa');
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        try {
            const storedLanguage = localStorage.getItem('language');

            if (storedLanguage === 'fa' || storedLanguage === 'en') {
                setLanguage(storedLanguage);
            } else if (storedLanguage !== null) {
                localStorage.removeItem('language');
            }
        } catch {
            // Ignore localStorage errors.
        }

        setIsInitialized(true);
    }, []);

    useEffect(() => {
        if (!isInitialized) {
            return;
        }

        const direction = language === 'fa' ? 'rtl' : 'ltr';
        const meta = translations[language].meta;

        const titleTimeout = window.setTimeout(() => {
            document.title = meta.title;
        }, 50);

        document.documentElement.lang = language;
        document.documentElement.dir = direction;

        setMetaContent('name', 'description', meta.description);
        setMetaContent('property', 'og:title', meta.ogTitle);
        setMetaContent('property', 'og:description', meta.ogDescription);
        setMetaContent('property', 'og:site_name', meta.siteName);
        setMetaContent(
            'property',
            'og:locale',
            language === 'fa' ? 'fa_IR' : 'en_US'
        );
        setMetaContent('name', 'twitter:title', meta.ogTitle);
        setMetaContent('name', 'twitter:description', meta.ogDescription);

        try {
            localStorage.setItem('language', language);
        } catch {
            // Ignore localStorage errors.
        }

        return () => {
            window.clearTimeout(titleTimeout);
        };
    }, [language, isInitialized]);

    const changeLanguage = (newLanguage: Language) => {
        setLanguage(newLanguage);
    };

    const toLocaleNumber = (value: number | string): string => {
        const normalizedValue = toEnglishDigits(String(value))
            .replace(/٪/g, '%');

        return language === 'fa'
            ? toPersianDigits(normalizedValue).replace(/%/g, '٪')
            : normalizedValue;
    };

    const contextValue: LanguageContextValue = {
        language,
        translations: translations[language],
        changeLanguage,
        toLocaleNumber
    };

    return (
        <LanguageContext.Provider value={contextValue}>
            {children}
        </LanguageContext.Provider>
    );
}

export default LanguageProvider;
