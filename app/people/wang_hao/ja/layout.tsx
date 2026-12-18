import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: '王 昊 · H!NT Lab',
    description: '上海大学計算機工学・科学学院 准教授、H!NT Lab 主宰。研究分野：人工知能、人間とAIの協働認知、自然言語処理。',
    locale: 'ja',
    zh: '/people/wang_hao/',
    en: '/people/wang_hao/en/',
    ja: '/people/wang_hao/ja/',
    type: 'profile',
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Hao WANG",
  "alternateName": "王 昊",
  "jobTitle": "Associate Professor, School of Computer Engineering and Science, Shanghai University",
  "url": "https://www.hintlab.cn/people/wang_hao/ja/",
  "image": "https://www.hintlab.cn/wang_hao.jpeg",
  "email": "mailto:wang-hao@shu.edu.cn",
  "affiliation": {
    "@type": "CollegeOrUniversity",
    "name": "Shanghai University",
    "url": "https://www.shu.edu.cn/"
  },
  "worksFor": {
    "@type": "Organization",
    "name": "H!NT Lab",
    "url": "https://www.hintlab.cn/"
  }
};

export default function WangHaoLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
            />
            {children}
        </>
    );
}
