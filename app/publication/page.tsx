import type { Metadata } from 'next';
import PublicationPage from '../components/PublicationPage';
import { pageMetadata } from '../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: '研究成果 · H!NT Lab',
    description: '按年份整理实验室近年来发表的代表性论文与会议成果。',
    locale: 'zh',
    zh: '/publication/',
    en: '/en/publication/',
    ja: '/ja/publication/',
});


export default function PublicationZH() {
  return (
    <PublicationPage
      title="研究成果"
      summary="按年份整理实验室近年来发表的代表性论文与会议成果。"
      homeHref="/"
      homeLabel="返回主页"
      emptyYearLabel="其他"
      pdfLabel="PDF 版"
      urlLabel="访问链接"
      doiLabel="DOI 链接"
      allYearsLabel="全部年份"
      filterAllLabel="全部"
      filterDocLabel="文档理解"
      filterHciLabel="人机交互"
      filterCogLabel="协同认知"
      filterSocialLabel="社会网络"
      emptyCategoryLabel="该类别下暂无论文。"
    />
  );
}
