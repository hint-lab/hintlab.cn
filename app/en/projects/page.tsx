import type { Metadata } from 'next';
import { getDict } from '../../lib/i18n';
import CollectionPage from '../../components/CollectionPage';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Research Projects · H!NT Lab',
    description: 'Research projects from H!NT Lab: questions, system design, public evidence, and limitations.',
    locale: 'en',
    zh: '/projects/',
    en: '/en/projects/',
    ja: '/ja/projects/',
});

export default function Page() {
    return <CollectionPage t={getDict('en')} locale="en" kind="projects" />;
}
