export interface HelpEntry {
  id: string
  name: string
  region: 'india' | 'international'
  /** One or two plain sentences: what they do for a reader, only what their own site says. */
  what: string
  url: string
  /** Shown link text */
  linkText: string
  /** ISO date the site was opened */
  checked: string
}

export const helpEntries: HelpEntry[] = [
  {
    id: 'mda-mumbai',
    name: 'Maharashtra Dyslexia Association, Mumbai',
    region: 'india',
    what: 'Offers support for people who find reading and spelling hard. It also runs programmes for parents, teachers and schools.',
    url: 'https://mdamumbai.com/',
    linkText: 'mdamumbai.com',
    checked: '2026-12-25',
  },
  {
    id: 'mda-chennai',
    name: 'Madras Dyslexia Association, Chennai',
    region: 'india',
    what: 'A non-profit that helps children with dyslexia and their parents. It also trains teachers and helps schools set up resource rooms.',
    url: 'https://mdachennai.com/',
    linkText: 'mdachennai.com',
    checked: '2026-12-25',
  },
  {
    id: 'udid',
    name: 'Unique Disability ID (UDID), Government of India',
    region: 'india',
    what: 'Explains how to apply for a disability certificate and a UDID card. The page also has the official rules for assessment, which include specific learning disability.',
    url: 'https://depwd.gov.in/en/unique-disability-id-udid/',
    linkText: 'depwd.gov.in',
    checked: '2026-12-25',
  },
  {
    id: 'rci',
    name: 'Rehabilitation Council of India',
    region: 'india',
    what: 'A government body that keeps the national register of qualified professionals in rehabilitation and special education.',
    url: 'https://rehabcouncil.nic.in/',
    linkText: 'rehabcouncil.nic.in',
    checked: '2026-12-25',
  },
  {
    id: 'bda',
    name: 'British Dyslexia Association',
    region: 'international',
    what: 'Has advice for adults and young people from 16, a free helpline and a checklist for adults. It says that specialist teachers and psychologists carry out assessments in the UK.',
    url: 'https://www.bdadyslexia.org.uk/advice/adults',
    linkText: 'bdadyslexia.org.uk',
    checked: '2026-12-25',
  },
  {
    id: 'dyslexia-ireland',
    name: 'Dyslexia Ireland',
    region: 'international',
    what: 'Works with children, young people and adults. It offers information, support services and assessments by psychologists.',
    url: 'https://dyslexia.ie/',
    linkText: 'dyslexia.ie',
    checked: '2026-12-25',
  },
  {
    id: 'adult-dyslexia-hub',
    name: 'Adult Dyslexia Hub',
    region: 'international',
    what: 'A learning website for adults, made by Dyslexia Ireland. It has videos about reading and spelling, study, work and helpful technology.',
    url: 'https://adultdyslexiahub.ie/',
    linkText: 'adultdyslexiahub.ie',
    checked: '2026-12-25',
  },
  {
    id: 'ida',
    name: 'International Dyslexia Association',
    region: 'international',
    what: 'A non-profit with information and services for people with dyslexia, their families and teachers.',
    url: 'https://dyslexiaida.org/',
    linkText: 'dyslexiaida.org',
    checked: '2026-12-25',
  },
  {
    id: 'eda',
    name: 'European Dyslexia Association',
    region: 'international',
    what: 'Brings together dyslexia associations from many countries in Europe.',
    url: 'https://eda-info.eu/',
    linkText: 'eda-info.eu',
    checked: '2026-12-25',
  },
  {
    id: 'ada-australia',
    name: 'Australian Dyslexia Association',
    region: 'international',
    what: 'A non-profit with services and support for young people and adults with dyslexia.',
    url: 'https://dyslexiaassociation.org.au/',
    linkText: 'dyslexiaassociation.org.au',
    checked: '2026-12-25',
  },
]

export const whoCanAssess: string =
  'In India, the official guidelines ask for a team: doctors, together with a clinical or rehabilitation psychologist or a special educator with a master\'s degree. For people over 18, they name a separate test made for adults.'

export const whoCanAssessSource: { name: string; url: string } = {
  name: 'Government of India, guidelines for assessing disabilities, 18 November 2026',
  url: 'https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/12/20261201399308783.pdf',
}
