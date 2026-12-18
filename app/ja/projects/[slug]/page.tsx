import { getDict } from '../../../lib/i18n';
import ProjectDetailPage from '../../../components/ProjectDetailPage';
import type { Metadata } from 'next';
import { getProject, listProjectSlugs } from '../../../lib/projects';
import { pageMetadata } from '../../../lib/seo';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject('ja', params.slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} · H!NT Lab`,
    description: project.description,
    locale: 'ja',
    zh: `/projects/${params.slug}/`,
    en: `/en/projects/${params.slug}/`,
    ja: `/ja/projects/${params.slug}/`,
  });
}


export function generateStaticParams() {
  return listProjectSlugs().map((slug) => ({ slug }));
}

export default function ProjectJA({ params }: { params: { slug: string } }) {
  return <ProjectDetailPage t={getDict('ja')} locale="ja" slug={params.slug} homeHref="/ja" />;
}
