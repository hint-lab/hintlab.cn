import type { Metadata } from 'next';
import { getDict } from '../../lib/i18n';
import CollectionPage from '../../components/CollectionPage';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Team · H!NT Lab',
    description: 'H!NT Lab team and graduate students.',
    locale: 'en',
    zh: '/team/',
    en: '/en/team/',
    ja: '/ja/team/',
});

export default function Page() {
    return <CollectionPage t={getDict('en')} locale="en" kind="team" />;
}
