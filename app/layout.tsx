import type { Metadata } from 'next';
import './globals.css';
import { OG_IMAGE, SITE_NAME, SITE_URL, alternatePaths } from './lib/seo';

const siteDescription = 'H!NT Lab · 人机智能融合实验室。研究人类与人工智能如何在复杂、开放且充满不确定性的真实环境中，共同理解、决策与创造。';

export const metadata: Metadata = {
  title: SITE_NAME,
  description: siteDescription,
  icons: [{ rel: 'icon', url: '/favicon.svg' }],
  metadataBase: new URL(SITE_URL),
  alternates: {
    ...alternatePaths('/', '/en/', '/ja/'),
    types: { 'application/rss+xml': '/feed.xml' },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: siteDescription,
    url: `${SITE_URL}/`,
    locale: 'zh_CN',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: siteDescription,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'H!NT Lab',
  alternateName: ['人机智能融合实验室', 'Human–AI iNTegration Lab'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/hint-lab-logo.svg`,
  email: 'wang-hao@shu.edu.cn',
  description: 'H!NT Lab (Human–AI iNTegration Lab) at Shanghai University studies how people and AI understand, decide, and create together in complex, open, and uncertain real-world environments.',
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: 'Shanghai University',
    url: 'https://www.shu.edu.cn/',
  },
  sameAs: ['https://github.com/hint-lab'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
