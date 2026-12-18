import type { MetadataRoute } from 'next';
import { absoluteUrl } from './lib/seo';
import { listProjectSlugs } from './lib/projects';
import { listPersonIds } from './lib/people';

type Entry = {
    zh: string;
    en: string;
    ja: string;
    priority: number;
    changefreq: 'daily' | 'weekly' | 'monthly';
};

function entryToSitemap({ zh, en, ja, priority, changefreq }: Entry): MetadataRoute.Sitemap {
    return [
        {
            url: absoluteUrl(zh),
            changeFrequency: changefreq,
            priority,
            alternates: { languages: { 'zh-CN': absoluteUrl(zh), en: absoluteUrl(en), ja: absoluteUrl(ja), 'x-default': absoluteUrl(zh) } },
        },
        {
            url: absoluteUrl(en),
            changeFrequency: changefreq,
            priority,
            alternates: { languages: { 'zh-CN': absoluteUrl(zh), en: absoluteUrl(en), ja: absoluteUrl(ja), 'x-default': absoluteUrl(zh) } },
        },
        {
            url: absoluteUrl(ja),
            changeFrequency: changefreq,
            priority,
            alternates: { languages: { 'zh-CN': absoluteUrl(zh), en: absoluteUrl(en), ja: absoluteUrl(ja), 'x-default': absoluteUrl(zh) } },
        },
    ];
}

export default function sitemap(): MetadataRoute.Sitemap {
    const entries: Entry[] = [
        { zh: '/', en: '/en/', ja: '/ja/', priority: 1.0, changefreq: 'weekly' },
        { zh: '/projects/', en: '/en/projects/', ja: '/ja/projects/', priority: 0.8, changefreq: 'monthly' },
        { zh: '/publication/', en: '/en/publication/', ja: '/ja/publication/', priority: 0.8, changefreq: 'monthly' },
        { zh: '/team/', en: '/en/team/', ja: '/ja/team/', priority: 0.7, changefreq: 'monthly' },
        { zh: '/people/wang_hao/', en: '/people/wang_hao/en/', ja: '/people/wang_hao/ja/', priority: 0.8, changefreq: 'monthly' },
    ];

    for (const slug of listProjectSlugs()) {
        entries.push({
            zh: `/projects/${slug}/`,
            en: `/en/projects/${slug}/`,
            ja: `/ja/projects/${slug}/`,
            priority: 0.6,
            changefreq: 'monthly',
        });
    }

    for (const id of listPersonIds()) {
        entries.push({
            zh: `/people/${id}/`,
            en: `/people/${id}/en/`,
            ja: `/people/${id}/ja/`,
            priority: 0.5,
            changefreq: 'monthly',
        });
    }

    return entries.flatMap(entryToSitemap);
}
