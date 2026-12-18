import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';
import { initGunovaSplashScreen } from './splash-screen.js';

type PageModule = { default: ComponentType<Record<string, unknown>> };

const pages = import.meta.glob<PageModule>('./pages/**/*.tsx');

createInertiaApp({
    title: (title) => (title ? `${title}` : 'GUNOVA DIGITAL — Produk Digital untuk Kebutuhan Bisnis Anda'),
    resolve: async (name) => {
        const importer = pages[`./pages/${name}.tsx`];
        if (!importer) {
            throw new Error(`Inertia page not found: ./pages/${name}.tsx`);
        }
        const mod = await importer();
        return mod.default;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
        initGunovaSplashScreen();
    },
});
