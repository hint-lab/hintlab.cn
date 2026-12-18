import type { Metadata } from 'next';
import { getDict } from '../lib/i18n';
import CollectionPage from '../components/CollectionPage';
import { pageMetadata } from '../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: '研究项目 · H!NT Lab',
    description: 'H!NT Lab 的研究项目：从研究问题、系统设计到公开证据与研究边界。',
    locale: 'zh',
    zh: '/projects/',
    en: '/en/projects/',
    ja: '/ja/projects/',
});

export default function Page() {
    return <CollectionPage t={getDict('zh')} locale="zh" kind="projects" />;
}
