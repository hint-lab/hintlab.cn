import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Hao WANG · H!NT Lab',
    description: 'Associate Professor at the School of Computer Engineering and Science, Shanghai University; leads H!NT Lab. Research: artificial intelligence, human–AI collaborative cognition, and natural language processing.',
    locale: 'en',
    zh: '/people/wang_hao/',
    en: '/people/wang_hao/en/',
    ja: '/people/wang_hao/ja/',
    type: 'profile',
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Hao WANG",
  "alternateName": "王昊",
  "jobTitle": "Associate Professor, School of Computer Engineering and Science, Shanghai University",
  "url": "https://www.hintlab.cn/people/wang_hao/en/",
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
