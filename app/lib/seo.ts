import type { Metadata } from 'next';

export const SITE_URL = 'https://www.hintlab.cn';
export const SITE_NAME = 'H!NT Lab';
export const OG_IMAGE = {
    url: `${SITE_URL}/hero.jpg`,
    width: 1672,
    height: 941,
    alt: 'H!NT Lab · Shanghai University',
};

export type SeoLocale = 'zh' | 'en' | 'ja';

const OG_LOCALE: Record<SeoLocale, string> = {
    zh: 'zh_CN',
    en: 'en_US',
    ja: 'ja_JP',
};

function normalizePath(path: string) {
    if (!path || path === '/') return '/';
    return path.endsWith('/') ? path : `${path}/`;
}

export function absoluteUrl(path: string) {
    return `${SITE_URL}${normalizePath(path)}`;
}

/** hreflang + canonical alternates in zh / en / ja */
export function alternatePaths(zh: string, en: string, ja: string, canonicalPath: string = zh) {
    const canonical = absoluteUrl(canonicalPath);
    return {
        canonical,
        languages: {
            'zh-CN': absoluteUrl(zh),
            en: absoluteUrl(en),
            ja: absoluteUrl(ja),
            'x-default': absoluteUrl(zh),
        },
    };
}

type PageMetadataInput = {
    title: string;
    description: string;
    locale: SeoLocale;
    zh: string;
    en: string;
    ja: string;
    type?: 'website' | 'article' | 'profile';
};

export function pageMetadata({ title, description, locale, zh, en, ja, type = 'website' }: PageMetadataInput): Metadata {
    const alternates = alternatePaths(zh, en, ja, locale === 'zh' ? zh : locale === 'en' ? en : ja);
    return {
        title,
        description,
        alternates,
        openGraph: {
            type,
            siteName: SITE_NAME,
            title,
            description,
            url: alternates.canonical,
            locale: OG_LOCALE[locale],
            images: [OG_IMAGE],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [OG_IMAGE.url],
        },
    };
}
