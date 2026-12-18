import type { Metadata } from 'next';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: '王昊 · H!NT Lab',
    description: '上海大学计算机工程与科学学院副教授，H!NT Lab 负责人。研究方向：人工智能、人机协同认知、自然语言处理。',
    locale: 'zh',
    zh: '/people/wang_hao/',
    en: '/people/wang_hao/en/',
    ja: '/people/wang_hao/ja/',
    type: 'profile',
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "王昊",
  "alternateName": "Hao WANG",
  "jobTitle": "Associate Professor, School of Computer Engineering and Science, Shanghai University",
  "url": "https://www.hintlab.cn/people/wang_hao/",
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
