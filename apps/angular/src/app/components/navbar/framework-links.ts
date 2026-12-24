import { isDevMode } from '@angular/core';

export const reactAppUrl = isDevMode()
    ? 'http://localhost:5173/react/'
    : '/react/';

export const nextAppUrl = isDevMode()
    ? 'http://localhost:3000/'
    : '/next/';