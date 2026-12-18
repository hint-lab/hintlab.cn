import type { Metadata } from 'next';
import { getDict } from './lib/i18n';
import LandingPage from './components/LandingPage';
import { pageMetadata } from './lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'H!NT Lab · 人机智能融合实验室',
    description: 'H!NT Lab · 人机智能融合实验室。研究人类与人工智能如何在复杂、开放且充满不确定性的真实环境中，共同理解、决策与创造。',
    locale: 'zh',
    zh: '/',
    en: '/en/',
    ja: '/ja/',
});

export default function HomePage() {
    const t = getDict('zh');
    return <LandingPage t={t} locale="zh" aboutHref="/people/wang_hao" publicationHref="/publication" />;
}
