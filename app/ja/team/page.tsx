import type { Metadata } from 'next';
import { getDict } from '../../lib/i18n';
import CollectionPage from '../../components/CollectionPage';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'チーム · H!NT Lab',
    description: 'H!NT Labのチームと在籍大学院生。',
    locale: 'ja',
    zh: '/team/',
    en: '/en/team/',
    ja: '/ja/team/',
});

export default function Page() {
    return <CollectionPage t={getDict('ja')} locale="ja" kind="team" />;
}
