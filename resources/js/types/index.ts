export type CategoryItem = {
    slug: string;
    number?: string;
    name: string;
    summary: string;
    icon?: string;
    url?: string;
};

export type PortfolioPlaceholderVariant =
    | 'catalog'
    | 'company'
    | 'voting'
    | 'pos'
    | 'healthcare'
    | 'logistics';

export type PortfolioProjectItem = {
    slug: string;
    title: string;
    category: 'Website Bisnis' | 'Aplikasi & Sistem';
    category_slug: string;
    type: string;
    status: string;
    short_description: string;
    objective: string;
    confirmed_features: string[];
    tech_stack: string[];
    image_path: string | null;
    placeholder_variant: PortfolioPlaceholderVariant;
    external_url: string | null;
};

export type BrandSocial = {
    name: string;
    handle: string;
    url: string;
};

export type BrandConfig = {
    brand: {
        name: string;
        short_name: string;
        tagline: string;
        description: string;
        logo: string;
        mark: string;
        year: string;
    };
    contact: {
        email: string;
        support_email: string;
        whatsapp_number: string;
        whatsapp_display: string;
        location: string;
        hours: string;
        response_sla: string;
    };
    social: BrandSocial[];
    splash?: {
        enabled: boolean;
        once_per_session: boolean;
        session_key: string;
    };
};

export type SharedPageProps = {
    brandName: string;
    brand: BrandConfig;
    categories: CategoryItem[];
    csrfToken: string;
    flash: {
        status?: string | null;
    };
    routes: {
        home: string;
        contactIndex: string;
        legalPrivacy: string;
        legalTerms: string;
        legalLicense: string;
    };
};
