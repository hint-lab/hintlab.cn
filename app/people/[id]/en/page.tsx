import { notFound } from 'next/navigation';
import PersonPage from '../../../components/PersonPage';
import { getPerson, listPersonIds, pick, type Locale } from '../../../lib/people';
import { pageMetadata } from '../../../lib/seo';
import type { Metadata } from 'next';


export function generateMetadata({ params }: { params: { id: string } }): Metadata {
    const person = getPerson(params.id);
    if (!person) return {};
    const name = pick(person.name, 'en') || params.id;
    const description = pick(person.title, 'en') || pick(person.tagline, 'en') || 'H!NT Lab';
    return pageMetadata({
        title: `${name} · H!NT Lab`,
        description,
        locale: 'en',
        zh: `/people/${params.id}/`,
        en: `/people/${params.id}/en/`,
        ja: `/people/${params.id}/ja/`,
    });
}

export function generateStaticParams() {
  return listPersonIds().map((id) => ({ id }));
}

export default function PersonEnPage({ params }: { params: { id: string } }) {
  const person = getPerson(params.id);
  if (!person) notFound();
  return <PersonPage person={person} locale={'en' as Locale} />;
}
