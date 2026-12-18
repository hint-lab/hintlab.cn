import type { Metadata } from 'next';
import { getDict } from '../lib/i18n';
import CollectionPage from '../components/CollectionPage';
import { pageMetadata } from '../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: '团队 · H!NT Lab',
    description: 'H!NT Lab 团队与在读研究生。',
    locale: 'zh',
    zh: '/team/',
    en: '/en/team/',
    ja: '/ja/team/',
});

export default function Page() {
    return <CollectionPage t={getDict('zh')} locale="zh" kind="team" />;
}
