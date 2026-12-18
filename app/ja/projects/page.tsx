import type { Metadata } from 'next';
import { getDict } from '../../lib/i18n';
import CollectionPage from '../../components/CollectionPage';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: '研究プロジェクト · H!NT Lab',
    description: 'H!NT Labの研究プロジェクト：問い、システム設計、公開資料、研究の限界。',
    locale: 'ja',
    zh: '/projects/',
    en: '/en/projects/',
    ja: '/ja/projects/',
});

export default function Page() {
    return <CollectionPage t={getDict('ja')} locale="ja" kind="projects" />;
}
