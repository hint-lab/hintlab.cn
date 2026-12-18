import type { Metadata } from 'next';
import PublicationPage from '../../components/PublicationPage';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Publications · H!NT Lab',
    description: 'A year-organized list of representative papers and conference output from the lab.',
    locale: 'en',
    zh: '/publication/',
    en: '/en/publication/',
    ja: '/ja/publication/',
});


export default function PublicationEN() {
  return (
    <PublicationPage
      locale="en"
      title="Publications"
      summary="A year-organized list of representative papers and conference output from the lab."
      homeHref="/en"
      homeLabel="Back to Home"
      emptyYearLabel="Others"
      pdfLabel="PDF"
      urlLabel="Link"
      doiLabel="DOI"
      allYearsLabel="All Years"
      filterAllLabel="All"
      filterDocLabel="Document Understanding"
      filterHciLabel="HCI"
      filterCogLabel="Collaborative Cognition"
      filterSocialLabel="Social Networks"
      emptyCategoryLabel="No publications found in this category."
    />
  );
}
