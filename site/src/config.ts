/**
 * Business details shown on the site. Anything left as null is not shown to
 * visitors (the company page says it is still to be added).
 */
interface SiteConfig {
  draft: boolean;
  name: string;
  phone: string | null;
  whatsapp: string | null;
  telegram: string | null;
  email: string | null;
  company: {
    legalName: string | null;
    address: string | null;
    representative: string | null;
    taxId: string | null;
    register: string | null;
    kraz: string | null;
  };
}

export const config: SiteConfig = {
  /** true: preview banner, hidden from search engines, sample vacancies shown. */
  draft: true,
  name: 'Baubrig',
  phone: null, // '+48 000 000 000'
  whatsapp: null, // digits only, with country code
  telegram: null, // username without @
  email: null,
  company: {
    legalName: null,
    address: null,
    representative: null,
    taxId: null, // NIP / VAT ID
    register: null, // KRS or CEIDG
    kraz: null, // employment agency register number (Poland)
  },
};

/**
 * Shown on the contact page for details still null above, only while draft is
 * true. Labelled as examples and not clickable, so nobody real gets contacted.
 */
export const sampleContact = {
  phone: '+48 000 000 000',
  whatsapp: '+48 000 000 000',
  telegram: '@example',
  email: 'kontakt@example.com',
};
