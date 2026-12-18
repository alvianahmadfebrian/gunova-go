import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type MouseEvent as ReactMouseEvent,
} from 'react';
import {
    LazyMotion,
    domAnimation,
    m,
    useReducedMotion,
} from 'motion/react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { CategoryItem, SharedPageProps } from '@/types';

const SocialBrandIcon = ({ name }: { name: string }) => {
    const normalized = name.toLowerCase();

    if (normalized.includes('github')) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
            >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
        );
    }

    if (normalized.includes('linkedin')) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
            >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        );
    }

    if (normalized.includes('instagram')) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
            >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
        );
    }

    if (normalized.includes('facebook')) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
            >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        );
    }

    if (normalized.includes('tiktok')) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
            >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
        );
    }

    return <Globe size={20} aria-hidden="true" />;
};

type GunovaTextHoverEffectProps = {
    text?: string;
    duration?: number;
};

const GunovaTextHoverEffect = ({
    text = 'GUNOVA',
    duration = 0,
}: GunovaTextHoverEffectProps) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const [hovered, setHovered] = useState(false);
    const [maskPosition, setMaskPosition] = useState({ cx: '50%', cy: '50%' });
    const reduce = useReducedMotion() ?? false;

    const handleMouseMove = useCallback((e: ReactMouseEvent<SVGSVGElement>) => {
        const svg = svgRef.current;
        if (!svg) {
            return;
        }
        const rect = svg.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            return;
        }
        const cxPercentage = ((e.clientX - rect.left) / rect.width) * 100;
        const cyPercentage = ((e.clientY - rect.top) / rect.height) * 100;
        setMaskPosition({
            cx: `${cxPercentage}%`,
            cy: `${cyPercentage}%`,
        });
    }, []);

    return (
        <svg
            ref={svgRef}
            width="100%"
            height="100%"
            viewBox="0 0 360 100"
            xmlns="http://www.w3.org/2000/svg"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onMouseMove={handleMouseMove}
            aria-hidden="true"
            className="relative z-30 cursor-pointer uppercase select-none"
        >
            <defs>
                <linearGradient
                    id="gunovaHoverTextGradient"
                    gradientUnits="userSpaceOnUse"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                >
                    <stop offset="0%" stopColor="#DCEEFF" />
                    <stop offset="28%" stopColor="#8AC9FF" />
                    <stop offset="55%" stopColor="#0074FF" />
                    <stop offset="80%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#003D98" />
                </linearGradient>

                <m.radialGradient
                    id="gunovaHoverRevealMask"
                    gradientUnits="userSpaceOnUse"
                    r="24%"
                    initial={{ cx: '50%', cy: '50%' }}
                    animate={maskPosition}
                    transition={
                        reduce
                            ? { duration: 0 }
                            : { duration, ease: 'easeOut' }
                    }
                >
                    <stop offset="0%" stopColor="white" />
                    <stop offset="100%" stopColor="black" />
                </m.radialGradient>

                <mask id="gunovaHoverTextMask">
                    <rect
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                        fill="url(#gunovaHoverRevealMask)"
                    />
                </mask>
            </defs>

            {/* Ghost hover backdrop outline */}
            <text
                x="50%"
                y="52%"
                textAnchor="middle"
                dominantBaseline="middle"
                strokeWidth="0.42"
                className="font-display fill-transparent stroke-white/20 text-[74px] font-bold tracking-[-0.02em] transition-opacity duration-300"
                style={{ opacity: hovered ? 0.8 : 0 }}
            >
                {text}
            </text>

            {/* Crisp continuous electric-blue stroke outline matching GUNOVA palette */}
            <m.text
                x="50%"
                y="52%"
                textAnchor="middle"
                dominantBaseline="middle"
                strokeWidth="0.42"
                className="font-display fill-transparent stroke-[#4FA3FF]/45 text-[74px] font-bold tracking-[-0.02em]"
                initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                    reduce
                        ? { duration: 0 }
                        : { duration: 0.9, ease: 'easeOut' }
                }
            >
                {text}
            </m.text>

            {/* Cursor spotlight masked blue-spectrum outline */}
            {!reduce && (
                <text
                    x="50%"
                    y="52%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    stroke="url(#gunovaHoverTextGradient)"
                    strokeWidth="0.52"
                    mask="url(#gunovaHoverTextMask)"
                    className="font-display fill-transparent text-[74px] font-bold tracking-[-0.02em]"
                    style={{ opacity: hovered ? 1 : 0 }}
                >
                    {text}
                </text>
            )}
        </svg>
    );
};

export const Footer = ({
    brandName,
    brand,
    routes,
}: {
    brandName: string;
    brand: SharedPageProps['brand'];
    categories: CategoryItem[];
    routes: SharedPageProps['routes'];
}) => {
    const currentYear = new Date().getFullYear();
    const cleanWhatsapp = brand.contact.whatsapp_number.replace(/\D/g, '');
    const whatsappHref = `https://wa.me/${cleanWhatsapp}`;

    const footerSections = useMemo(
        () => [
            {
                title: 'Navigasi',
                links: [
                    { label: 'Beranda', href: `${routes.home}#hero-section`, pulse: false },
                    { label: 'Solusi Digital', href: `${routes.home}#kategori-produk`, pulse: false },
                    { label: 'Portofolio Proyek', href: `${routes.home}#portofolio-proyek`, pulse: false },
                    { label: 'Keunggulan', href: `${routes.home}#keunggulan`, pulse: false },
                    { label: 'Pilihan Layanan', href: `${routes.home}#pilihan-layanan`, pulse: false },
                ],
            },
            {
                title: 'Informasi & Layanan',
                links: [
                    { label: 'Kebijakan Privasi', href: routes.legalPrivacy, pulse: false },
                    { label: 'Syarat & Ketentuan', href: routes.legalTerms, pulse: false },
                    { label: 'Informasi Lisensi', href: routes.legalLicense, pulse: false },
                    {
                        label: 'Konsultasi Proyek',
                        href: `${routes.contactIndex}?topik=konsultasi-bisnis#konsultasi`,
                        pulse: true,
                    },
                ],
            },
        ],
        [routes.contactIndex, routes.home, routes.legalLicense, routes.legalPrivacy, routes.legalTerms]
    );

    const contactInfo = useMemo(
        () => [
            {
                icon: Mail,
                text: brand.contact.email,
                href: `mailto:${brand.contact.email}`,
                external: false,
            },
            {
                icon: Phone,
                text: brand.contact.whatsapp_display,
                href: whatsappHref,
                external: true,
            },
            {
                icon: MapPin,
                text: brand.contact.location,
                href: null as string | null,
                external: false,
            },
        ],
        [brand.contact.email, brand.contact.location, brand.contact.whatsapp_display, whatsappHref]
    );

    // Ensure touch devices preserve scroll smoothness without forcing unnecessary redraws
    useEffect(() => {
        // Intentional no-op lifecycle alignment with template structure
    }, []);

    return (
        <LazyMotion features={domAnimation}>
            <footer className="gunova-hover-footer-shell relative w-full overflow-hidden">
                <div className="relative z-40 mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 sm:pt-16 lg:px-8 lg:pt-18 lg:pb-10">
                    <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-14">
                            {/* Brand Overview Column */}
                            <div className="flex flex-col space-y-4">
                                <a
                                    href={routes.home}
                                    aria-label={`Kembali ke beranda ${brandName}`}
                                    className="inline-flex w-fit items-center gap-3"
                                >
                                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-xs">
                                        <img
                                            src={brand.brand.mark}
                                            alt=""
                                            width={263}
                                            height={263}
                                            className="size-full object-contain select-none"
                                        />
                                    </span>
                                    <span className="font-display text-2xl font-bold tracking-tight text-white">
                                        {brand.brand.short_name}{' '}
                                        <span className="text-[#4FA3FF]">DIGITAL</span>
                                    </span>
                                </a>

                                <p className="text-sm leading-relaxed text-[#CBD5E1]/80">
                                    {brand.brand.description}
                                </p>
                            </div>

                            {/* Navigation & Legal Link Columns */}
                            {footerSections.map((section) => (
                                <div key={section.title}>
                                    <h2 className="font-display mb-6 text-lg font-semibold tracking-tight text-white">
                                        {section.title}
                                    </h2>
                                    <ul className="space-y-3 text-sm text-[#CBD5E1]/80">
                                        {section.links.map((link) => (
                                            <li key={link.label} className="relative w-fit">
                                                <a
                                                    href={link.href}
                                                    className="transition-colors hover:text-[#4FA3FF]"
                                                >
                                                    {link.label}
                                                </a>
                                                {link.pulse && (
                                                    <span
                                                        aria-hidden
                                                        className="absolute top-0.5 -right-3 size-2 rounded-full bg-[#0074FF] motion-safe:animate-pulse"
                                                    />
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                            {/* Contact Us Column */}
                            <div>
                                <h2 className="font-display mb-6 text-lg font-semibold tracking-tight text-white">
                                    Hubungi Kami
                                </h2>
                                <ul className="space-y-4 text-sm text-[#CBD5E1]/80">
                                    {contactInfo.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <li
                                                key={item.text}
                                                className="flex items-start space-x-3"
                                            >
                                                <Icon
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-[#4FA3FF]"
                                                />
                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        target={item.external ? '_blank' : undefined}
                                                        rel={item.external ? 'noopener noreferrer' : undefined}
                                                        className="transition-colors hover:text-[#4FA3FF]"
                                                    >
                                                        {item.text}
                                                    </a>
                                                ) : (
                                                    <span className="leading-relaxed">
                                                        {item.text}
                                                    </span>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>

                        <hr className="my-8 border-t border-white/12" />

                        {/* Bottom Social Icons & Copyright Row */}
                        <div className="flex flex-col items-center justify-between gap-4 text-sm text-[#94A3B8] md:flex-row">
                            <div className="flex items-center space-x-6">
                                {brand.social.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        className="text-[#94A3B8] transition-colors hover:text-[#4FA3FF]"
                                    >
                                        <SocialBrandIcon name={social.name} />
                                    </a>
                                ))}
                            </div>

                            <p className="text-center md:text-left">
                                &copy; {currentYear} {brandName}. Seluruh hak cipta dilindungi.
                            </p>
                        </div>
                    </div>

                    {/* Monumental Hover Outline SVG Text Effect */}
                    <div className="relative z-30 mx-auto -mt-36 -mb-20 hidden h-[24rem] max-w-7xl px-4 sm:px-6 lg:flex lg:px-8">
                        <GunovaTextHoverEffect text={brand.brand.short_name} />
                    </div>

                    {/* Full-Bleed Bottom Radial Gradient Backdrop */}
                    <div
                        aria-hidden
                        className="gunova-hover-footer-bg pointer-events-none absolute inset-0 z-0"
                    />
            </footer>
        </LazyMotion>
    );
};
