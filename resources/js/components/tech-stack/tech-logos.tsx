import type { SVGProps } from 'react';
import type { TechId } from './tech-stack-data';

type LogoProps = SVGProps<SVGSVGElement>;

const Html5Logo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path d="M6 4h20l-1.8 20.5L16 27l-8.2-2.5L6 4Z" fill="#E34F26" />
        <path d="M16 5.8v19.4l6.6-2L24.1 5.8H16Z" fill="#EF652A" />
        <path
            d="M16 13.5h-4.1l-.3-3.2H16V7.2H8.4l.8 9.4H16v-3.1Zm0 7.9-3.6-1-.2-2.5H9.1l.4 4.9 6.5 1.8v-3.2Z"
            fill="#EBEBEB"
        />
        <path
            d="M16 13.5v3.1h3.6l-.3 3.8-3.3 1v3.2l6.5-1.8.8-9.3H16Zm0-6.3v3.1h7.3l.2-3.1H16Z"
            fill="#FFFFFF"
        />
    </svg>
);

const Css3Logo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path d="M6 4h20l-1.8 20.5L16 27l-8.2-2.5L6 4Z" fill="#1572B6" />
        <path d="M16 5.8v19.4l6.6-2L24.1 5.8H16Z" fill="#33A9DC" />
        <path
            d="M16 13.4H11.5l-.2-2.8H16V7.6H8.3l.8 8.8H16v-3Zm0 8.1-3.5-1-.2-2.4H9.2l.4 4.8 6.4 1.8v-3.2Z"
            fill="#EBEBEB"
        />
        <path
            d="M16 13.4v3h3.6l-.3 4-3.3 1v3.2l6.5-1.8.9-9.4H16Zm0-5.8v3h7.3l.3-3H16Z"
            fill="#FFFFFF"
        />
    </svg>
);

const JavaScriptLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
            d="M17.4 22.8c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.6-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.8 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.2 3.5-2.4 0-3.9-1.1-4.6-2.6l2.1-1.2Zm-8.2.2c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6V14.3h2.5v8.5c0 2.6-1.5 3.8-3.7 3.8-2 0-3.2-1-3.8-2.3l2.1-1.3Z"
            fill="#111827"
        />
    </svg>
);

const TypeScriptLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6" />
        <path
            d="M17.2 24.4v-2.1c.7.4 1.6.7 2.5.7 1 0 1.6-.4 1.6-1 0-.7-.6-1-1.8-1.4-1.7-.6-2.7-1.4-2.7-3.1 0-1.7 1.3-2.9 3.4-2.9 1.1 0 2 .2 2.7.5v2c-.6-.3-1.4-.6-2.3-.6-.9 0-1.4.4-1.4.9 0 .6.5.9 1.7 1.3 1.8.6 2.8 1.4 2.8 3.1 0 1.8-1.4 3.1-3.6 3.1-1.2 0-2.3-.2-2.9-.5ZM11.8 24.8V16.6H9v-1.9h8v1.9h-2.8v8.2h-2.4Z"
            fill="#FFFFFF"
        />
    </svg>
);

const ReactLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <circle cx="16" cy="16" r="2.4" fill="#087EA4" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#087EA4" strokeWidth="1.6" />
        <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#087EA4"
            strokeWidth="1.6"
        />
        <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#087EA4"
            strokeWidth="1.6"
        />
    </svg>
);

const TailwindLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path
            d="M16 9c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C20.3 10.4 18.9 9 16 9Zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6Z"
            fill="#06B6D4"
        />
    </svg>
);

const ViteLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path d="M27.6 6.8 16.5 26.6a.6.6 0 0 1-1 0L4.4 6.8a.6.6 0 0 1 .6-.9l11 2a.6.6 0 0 0 .2 0l10.8-2a.6.6 0 0 1 .6.9Z" fill="#646CFF" />
        <path d="M21.2 4.8 13.5 6.3a.4.4 0 0 0-.3.4l-.5 8.1a.4.4 0 0 0 .5.4l2.1-.5a.4.4 0 0 1 .5.5l-.6 3.1a.4.4 0 0 0 .5.5l1.3-.4a.4.4 0 0 1 .5.5l-1 4.8c-.1.3.3.5.5.2l7-12.1a.4.4 0 0 0-.4-.6l-2.2.4a.4.4 0 0 1-.5-.5l1.4-4.9a.4.4 0 0 0-.5-.5Z" fill="#FFD028" />
    </svg>
);

const PhpLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <ellipse cx="16" cy="16" rx="13.5" ry="8.5" fill="#777BB4" />
        <path
            d="M8.5 19.6 9.8 13h2.8c1.5 0 2.3.8 2 2.2-.3 1.7-1.6 2.6-3.1 2.6h-1.2l-.4 1.8H8.5Zm2.1-3.1h.9c.8 0 1.4-.4 1.5-1.1.1-.6-.2-1-1-1h-.9l-.5 2.1Zm4.4 3.1 1.6-8.4h1.5l-.4 1.8h1.4c1.5 0 2.1.7 1.8 2l-.9 4.6h-1.5l.8-4.1c.1-.7-.1-1-.9-1h-1.1l-1 5.1h-1.3Zm6.4 0 1.3-6.6h2.8c1.5 0 2.3.8 2 2.2-.3 1.7-1.6 2.6-3.1 2.6h-1.2l-.4 1.8h-1.4Zm2.1-3.1h.9c.8 0 1.4-.4 1.5-1.1.1-.6-.2-1-1-1h-.9l-.5 2.1Z"
            fill="#FFFFFF"
        />
    </svg>
);

const LaravelLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path
            d="M27.3 9.7a.8.8 0 0 0-.4-.7l-3.6-2a.8.8 0 0 0-.8 0l-3.6 2a.8.8 0 0 0-.4.7v6.2l-3.9 2.2V8.2a.8.8 0 0 0-.4-.7l-4.2-2.4a.8.8 0 0 0-.8 0L5 7.5a.8.8 0 0 0-.4.7v11.7a.8.8 0 0 0 .4.7l8.2 4.7a.8.8 0 0 0 .8 0l4.3-2.5 4.2 2.4a.8.8 0 0 0 .8 0l3.6-2a.8.8 0 0 0 .4-.7v-12.8Z"
            stroke="#FF2D20"
            strokeWidth="1.6"
            strokeLinejoin="round"
        />
        <path
            d="M5 8.1 9.6 10.7l4.6-2.6M9.6 10.7v11.6m4.6-4.2 4.3 2.5m0-10.9 4.2 2.4 4.2-2.4M22.7 12.1v6.2l-4.2 2.4"
            stroke="#FF2D20"
            strokeWidth="1.4"
            strokeLinejoin="round"
        />
    </svg>
);

const InertiaLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#6366F1" />
        <path d="M10.5 11.2 15.5 16l-5 4.8h4l5-4.8-5-4.8h-4Z" fill="#FFFFFF" />
        <path d="M17 11.2 22 16l-5 4.8h4l5-4.8-5-4.8h-4Z" fill="#C7D2FE" />
    </svg>
);

const GoLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path
            d="M3 13.5h3.5M1.8 16h3.8M3.5 18.5h3.2"
            stroke="#00ADD8"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
        <path
            d="M13.6 10.2c2.5 0 4.2 1.1 5 2.7l-2.3 1.2c-.5-.9-1.4-1.4-2.7-1.4-2.1 0-3.5 1.5-3.5 3.6s1.4 3.6 3.5 3.6c1.6 0 2.6-.7 2.9-2h-2.9v-2.2h5.4v1.1c0 3.4-2.1 5.6-5.4 5.6-3.6 0-6.2-2.5-6.2-6s2.6-6.2 6.2-6.2Z"
            fill="#00ADD8"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M25 10.2c3.1 0 5.2 2.5 5.2 6s-2.1 6-5.2 6-5.2-2.5-5.2-6 2.1-6 5.2-6Zm0 2.5c-1.5 0-2.5 1.5-2.5 3.5s1 3.5 2.5 3.5 2.5-1.5 2.5-3.5-1-3.5-2.5-3.5Z"
            fill="#00ADD8"
        />
    </svg>
);

const FlutterLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path d="M17.5 4 6 15.5l3.6 3.6L24.7 4h-7.2Z" fill="#47C5FB" />
        <path d="M17.5 14.8 11.4 20.9l3.6 3.6 9.7-9.7h-7.2Z" fill="#47C5FB" />
        <path d="M15 24.5 17.5 27h7.2l-6.1-6.1-3.6 3.6Z" fill="#00569E" />
        <path d="M11.4 20.9 15 17.3l3.6 3.6-3.6 3.6-3.6-3.6Z" fill="#00B5F8" />
    </svg>
);

const MysqlLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path
            d="M25.6 22.8c-1.8-.3-3.2-.1-4.1.4-.4-.7-.9-1.5-1.7-2.2-1.1-1-2.5-1.5-4.1-1.9-1.2-.3-2.5-.6-3.4-1.3-.9-.8-1.5-2-2.2-3.4-.6-1.3-1.2-2.7-2.3-3.8-.7-.7-1.6-1.1-2.5-1.2.9-.9 2.3-1.4 3.8-1 1.7.4 3.1 1.7 4.3 3.2 1 1.3 1.9 2.7 3.2 3.6 1.3.9 2.9 1.2 4.4 1.8 1.5.6 2.9 1.5 3.6 2.9.4.8.7 1.9 1 2.9Z"
            fill="#00758F"
        />
        <circle cx="9.6" cy="10.8" r="1" fill="#F29111" />
        <path d="M7.2 24.5h17.6" stroke="#F29111" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
);

const SqliteLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path d="M7 5.5A3.5 3.5 0 0 1 10.5 2h12A3.5 3.5 0 0 1 26 5.5v17a3.5 3.5 0 0 1-3.5 3.5H10.5A3.5 3.5 0 0 1 7 22.5v-17Z" fill="#0F80CC" />
        <path
            d="M23.5 7.5c-4.6 2.5-8.4 7-10.3 12.6-.9 2.6-1.2 5.4-1.2 8.4l2.4-.8c.4-3.7 1.4-7.2 3-10.2 1.8-3.4 4.2-6.2 7.1-8.2l-1-1.8Z"
            fill="#FFFFFF"
        />
    </svg>
);

const MongoDbLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path
            d="M16 3.5c-.5.9-1.1 1.6-2 2.5-2.6 2.5-4.8 5.7-4.8 10.1 0 4.5 2.8 7.8 6.1 9.1l.7.3V3.5Z"
            fill="#47A248"
        />
        <path
            d="M16 3.5v22l.7-.3c3.3-1.3 6.1-4.6 6.1-9.1 0-4.4-2.2-7.6-4.8-10.1-.9-.9-1.5-1.6-2-2.5Z"
            fill="#599636"
        />
        <path d="M15.3 25.1v3.2c0 .4.3.7.7.7s.7-.3.7-.7v-3.2h-1.4Z" fill="#9CA3AF" />
    </svg>
);

const GithubLogo = (props: LogoProps) => (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C9.37 4 4 9.5 4 16.3c0 5.43 3.44 10.04 8.2 11.67.6.11.82-.27.82-.6 0-.3-.01-1.08-.02-2.12-3.34.74-4.04-1.65-4.04-1.65-.55-1.42-1.33-1.8-1.33-1.8-1.09-.76.08-.75.08-.75 1.2.09 1.84 1.27 1.84 1.27 1.07 1.88 2.81 1.34 3.5 1.02.11-.8.42-1.34.76-1.65-2.67-.31-5.47-1.37-5.47-6.08 0-1.34.47-2.44 1.24-3.3-.12-.31-.54-1.56.12-3.26 0 0 1.01-.33 3.3 1.26a11.3 11.3 0 0 1 6 0c2.29-1.59 3.3-1.26 3.3-1.26.66 1.7.24 2.95.12 3.26.77.86 1.24 1.96 1.24 3.3 0 4.72-2.81 5.77-5.49 6.07.43.38.82 1.13.82 2.28 0 1.65-.01 2.97-.01 3.38 0 .33.22.71.83.59C24.57 26.34 28 21.73 28 16.3 28 9.5 22.63 4 16 4Z"
            fill="#06112D"
        />
    </svg>
);

const LOGOS: Record<TechId, (props: LogoProps) => ReturnType<typeof Html5Logo>> = {
    html5: Html5Logo,
    css3: Css3Logo,
    javascript: JavaScriptLogo,
    typescript: TypeScriptLogo,
    react: ReactLogo,
    tailwind: TailwindLogo,
    vite: ViteLogo,
    php: PhpLogo,
    laravel: LaravelLogo,
    go: GoLogo,
    inertia: InertiaLogo,
    flutter: FlutterLogo,
    mysql: MysqlLogo,
    sqlite: SqliteLogo,
    mongodb: MongoDbLogo,
    github: GithubLogo,
};

export const TechLogo = ({ id, className }: { id: TechId; className?: string }) => {
    const Component = LOGOS[id];

    return <Component className={className} />;
};
