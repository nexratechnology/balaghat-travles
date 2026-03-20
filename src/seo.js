import { company } from './data/siteContent'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: company.name,
  url: company.siteUrl,
  telephone: company.phoneLabel,
  email: company.emailLabel,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Balaghat',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
  },
  areaServed: ['India', 'Nepal', 'Bhutan'],
  sameAs: [company.whatsappHref, company.instagramHref],
}

export const pageSeo = {
  home: {
    title: 'Balaghat Tour and Travels | India, Nepal and Bhutan Road Tours',
    description:
      'Balaghat Tour and Travels offers road tours from Balaghat for Ayodhya, Varanasi, Bhedaghat, Nepal, Bhutan, pilgrimage routes, and family travel planning.',
    path: '/',
    keywords:
      'Balaghat Tour and Travels, Balaghat travel agency, Ayodhya tour from Balaghat, Nepal road tour, Bhutan package, pilgrimage travel, family trip planner',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'WebSite',
          name: company.name,
          url: company.siteUrl,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${company.siteUrl}/packages`,
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    },
  },
  about: {
    title: 'About Balaghat Tour and Travels | Trusted Road Tour Planning',
    description:
      'Learn about Balaghat Tour and Travels, our experience in pilgrimage, family, Nepal, and Bhutan road journeys, and our customer-first planning approach.',
    path: '/about',
    keywords:
      'about Balaghat Tour and Travels, Balaghat travel company, pilgrimage planner, family travel agency Balaghat',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'AboutPage',
          name: 'About Balaghat Tour and Travels',
          url: `${company.siteUrl}/about`,
          description:
            'Company profile, values, experience, and service approach for Balaghat Tour and Travels.',
        },
      ],
    },
  },
  packages: {
    title: 'Tour Packages | Balaghat Tour and Travels',
    description:
      'Explore pilgrimage, family, scenic, Nepal, and Bhutan tour packages from Balaghat with direct enquiry support and route guidance.',
    path: '/packages',
    keywords:
      'Balaghat tour packages, Nepal package from Balaghat, Bhutan road trip package, pilgrimage package, family road tour',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'CollectionPage',
          name: 'Tour Packages',
          url: `${company.siteUrl}/packages`,
          description: 'Package catalogue for pilgrimage, scenic, family, Nepal, and Bhutan tours.',
        },
      ],
    },
  },
  gallery: {
    title: 'Travel Gallery | Balaghat Tour and Travels',
    description:
      'View destination photos, travel moments, and journey visuals from Balaghat Tour and Travels packages across India, Nepal, and Bhutan.',
    path: '/gallery',
    keywords:
      'Balaghat travel gallery, tour photos, pilgrimage journey photos, Nepal Bhutan travel images',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'ImageGallery',
          name: 'Travel Gallery',
          url: `${company.siteUrl}/gallery`,
          description: 'Destination photos and visual travel highlights from company journeys.',
        },
      ],
    },
  },
  contact: {
    title: 'Contact Balaghat Tour and Travels | Call or WhatsApp Booking Support',
    description:
      'Contact Balaghat Tour and Travels for tour planning, booking support, route guidance, and direct WhatsApp enquiries for India, Nepal, and Bhutan trips.',
    path: '/contact',
    keywords:
      'contact Balaghat Tour and Travels, WhatsApp travel booking, Balaghat trip enquiry, tour booking support',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'ContactPage',
          name: 'Contact Balaghat Tour and Travels',
          url: `${company.siteUrl}/contact`,
          description: 'Direct contact page for booking support, enquiries, and travel planning.',
        },
      ],
    },
  },
  privacy: {
    title: 'Privacy Policy | Balaghat Tour and Travels',
    description:
      'Read the privacy policy for Balaghat Tour and Travels, including enquiry handling, WhatsApp communication, and website information practices.',
    path: '/privacy',
    keywords: 'privacy policy Balaghat Tour and Travels, travel enquiry privacy, WhatsApp privacy policy',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy',
      url: `${company.siteUrl}/privacy`,
      description: 'Privacy practices for website enquiries and customer communication.',
    },
  },
  terms: {
    title: 'Terms of Service | Balaghat Tour and Travels',
    description:
      'Read the website and booking communication terms for Balaghat Tour and Travels, including enquiry, planning, and confirmation terms.',
    path: '/terms',
    keywords: 'terms of service Balaghat Tour and Travels, travel booking terms, website terms',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Terms of Service',
      url: `${company.siteUrl}/terms`,
      description: 'Terms for website usage, enquiries, and booking communication.',
    },
  },
}
