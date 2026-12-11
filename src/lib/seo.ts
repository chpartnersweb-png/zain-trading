import { site, mapLink } from '../data/site';

interface BusinessImage {
  url: string;
  width: number;
  height: number;
}

export function createStructuredData(origin: URL, officeImage: BusinessImage, logoImage: BusinessImage) {
  const home = new URL('/', origin).href;
  const businessId = `${home}#organization`;
  const websiteId = `${home}#website`;
  const webpageId = `${home}#webpage`;
  const yardId = `${home}#noda-yard`;
  const logoId = `${home}#logo`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageObject',
        '@id': logoId,
        contentUrl: logoImage.url,
        url: logoImage.url,
        width: logoImage.width,
        height: logoImage.height,
        caption: site.name,
        inLanguage: 'ja-JP',
      },
      {
        '@type': 'AutoDealer',
        '@id': businessId,
        name: site.name,
        legalName: site.name,
        alternateName: site.englishName,
        url: home,
        description: site.description,
        logo: { '@id': logoId },
        image: {
          '@type': 'ImageObject',
          contentUrl: officeImage.url,
          url: officeImage.url,
          width: officeImage.width,
          height: officeImage.height,
          caption: 'ゼーントレーディング合同会社の事務所',
        },
        telephone: site.internationalPhone,
        address: { '@type': 'PostalAddress', ...site.addressDetails },
        hasMap: mapLink(site.address),
        areaServed: { '@type': 'Country', name: '日本' },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: site.openingDays.map(day => `https://schema.org/${day}`),
          opens: site.opens,
          closes: site.closes,
        }],
        contactPoint: [{
          '@type': 'ContactPoint',
          telephone: site.internationalPhone,
          contactType: 'customer service',
          url: `${home}#contact`,
          areaServed: 'JP',
        }, {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          url: site.whatsapp,
        }],
        sameAs: [site.instagram, site.tiktok, site.line],
      },
      {
        '@type': 'Place',
        '@id': yardId,
        name: `${site.name} 野田ヤード`,
        url: `${home}#access`,
        address: { '@type': 'PostalAddress', ...site.yardAddressDetails },
        hasMap: site.yardMap,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: home,
        name: site.name,
        alternateName: site.englishName,
        inLanguage: 'ja-JP',
        publisher: { '@id': businessId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: home,
        name: site.title,
        description: site.description,
        inLanguage: 'ja-JP',
        isPartOf: { '@id': websiteId },
        about: [{ '@id': businessId }, { '@id': yardId }],
        mainEntity: { '@id': businessId },
      },
    ],
  };
}

export const serializeStructuredData = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
