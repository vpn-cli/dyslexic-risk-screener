export type SourceId =
  | 'carroll2025'
  | 'reis2020'
  | 'heath2006'
  | 'araujo2019'
  | 'engelhardt2021'
  | 'vandenboer2018'
  | 'brysbaert2019'
  | 'lefly2000'
  | 'snowling2016'
  | 'fernandes2025'
  | 'azzarello2026'
  | 'zorzi2012'
  | 'galliussi2020'
  | 'griffiths2016'
  | 'boeve2026'
  | 'kuperman2025'
  | 'bda'

export interface Source {
  id: SourceId
  /** Authors, short form: "Brysbaert" or "Snowling et al." */
  authors: string
  year: number
  title: string
  /** Journal, book or organisation */
  where: string
  /** DOI link or the page itself */
  url: string
  /** One plain sentence with what the source found. No more than it says. */
  finding: string
  /** ISO date the source was opened */
  checked: string
}

export const sources: Record<SourceId, Source> = {
  carroll2025: {
    id: 'carroll2025',
    authors: 'Carroll et al.',
    year: 2025,
    title: 'Toward a consensus on dyslexia: findings from a Delphi study',
    where: 'Journal of Child Psychology and Psychiatry',
    url: 'https://doi.org/10.1111/jcpp.14123',
    finding:
      'A panel of experts agreed that dyslexia is a difficulty with reading and spelling. It ranges from mild to severe. Trouble with speech sounds is common, but does not explain everything.',
    checked: '2026-12-25',
  },
  reis2020: {
    id: 'reis2020',
    authors: 'Reis et al.',
    year: 2020,
    title:
      'Reading and reading-related skills in adults with dyslexia from different orthographic systems: a review and meta-analysis',
    where: 'Annals of Dyslexia',
    url: 'https://doi.org/10.1007/s11881-020-00205-x',
    finding:
      'Across 178 studies, adults with dyslexia had more trouble reading words and made-up words, mostly with speed. Differences in tasks with speech sounds were smaller.',
    checked: '2026-12-25',
  },
  heath2006: {
    id: 'heath2006',
    authors: 'Heath et al.',
    year: 2006,
    title: 'Psychophysical indices of perceptual functioning in dyslexia: a psychometric analysis',
    where: 'Cognitive Neuropsychology',
    url: 'https://doi.org/10.1080/02643290500538398',
    finding:
      'Adults picked which made-up word sounds like a real word. Adults with dyslexia got about 39 of 60 right, and the comparison group got about 54.',
    checked: '2026-12-25',
  },
  araujo2019: {
    id: 'araujo2019',
    authors: 'Araújo and Faísca',
    year: 2019,
    title: 'A meta-analytic review of naming-speed deficits in developmental dyslexia',
    where: 'Scientific Studies of Reading',
    url: 'https://doi.org/10.1080/10888438.2019.1572758',
    finding:
      'Across many studies, people with dyslexia were clearly slower than others of the same age at naming rows of familiar things, such as letters or numbers.',
    checked: '2026-12-25',
  },
  engelhardt2021: {
    id: 'engelhardt2021',
    authors: 'Engelhardt et al.',
    year: 2021,
    title: 'Are linguistic prediction deficits characteristic of adults with dyslexia?',
    where: 'Brain Sciences',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7825117/',
    finding:
      'Native English speakers named 36 numbers aloud. Students without dyslexia took about 13 seconds on average, and adults with dyslexia took about 17.',
    checked: '2026-12-25',
  },
  vandenboer2018: {
    id: 'vandenboer2018',
    authors: 'van den Boer et al.',
    year: 2018,
    title:
      'Simulation of dyslexia. How literacy and cognitive skills can help distinguish college students with dyslexia from malingerers',
    where: 'PLOS ONE',
    url: 'https://doi.org/10.1371/journal.pone.0196903',
    finding:
      'In a small Dutch study, students with dyslexia were slower on average at naming 50 numbers aloud and at reading a short text silently.',
    checked: '2026-12-25',
  },
  brysbaert2019: {
    id: 'brysbaert2019',
    authors: 'Brysbaert',
    year: 2019,
    title: 'How many words do we read per minute? A review and meta-analysis of reading rate',
    where: 'Journal of Memory and Language',
    url: 'https://doi.org/10.1016/j.jml.2019.104047',
    finding:
      'Adults silently read English fiction at about 260 words per minute on average, and most fall between 200 and 320. For non-fiction it is 238, and 175 to 300. People reading English as a second language are slower.',
    checked: '2026-12-25',
  },
  lefly2000: {
    id: 'lefly2000',
    authors: 'Lefly and Pennington',
    year: 2000,
    title: 'Reliability and validity of the Adult Reading History Questionnaire',
    where: 'Journal of Learning Disabilities',
    url: 'https://doi.org/10.1177/002221940003300306',
    finding:
      'Adults answered questions about their own reading history. Their answers matched their reading test results fairly well.',
    checked: '2026-12-25',
  },
  snowling2016: {
    id: 'snowling2016',
    authors: 'Snowling and Melby-Lervåg',
    year: 2016,
    title: 'Oral language deficits in familial dyslexia: a meta-analysis and review',
    where: 'Psychological Bulletin',
    url: 'https://doi.org/10.1037/bul0000037',
    finding:
      'About 45 in 100 children with a parent, brother or sister with dyslexia had dyslexia too. Without this family link it was about 12 in 100.',
    checked: '2026-12-25',
  },
  fernandes2025: {
    id: 'fernandes2025',
    authors: 'Fernandes et al.',
    year: 2025,
    title: 'Mirror invariance dies hard during letter processing by dyslexic college students',
    where: 'Scientific Reports',
    url: 'https://doi.org/10.1038/s41598-025-21092-5',
    finding:
      'Mixing up letters like b and d is common in people who are just learning to read. It often lasts longer in people with dyslexia.',
    checked: '2026-12-25',
  },
  azzarello2026: {
    id: 'azzarello2026',
    authors: 'Azzarello et al.',
    year: 2026,
    title:
      "Does font improve reading in dyslexic children?: meta-analysis of dyslexia-friendly fonts and dyslexic children's reading performance",
    where: 'Annals of Dyslexia',
    url: 'https://doi.org/10.1007/s11881-026-00389-8',
    finding:
      'Across 15 studies, special dyslexia fonts such as OpenDyslexic and Dyslexie did not reliably make reading faster or more accurate.',
    checked: '2026-12-25',
  },
  zorzi2012: {
    id: 'zorzi2012',
    authors: 'Zorzi et al.',
    year: 2012,
    title: 'Extra-large letter spacing improves reading in dyslexia',
    where: 'Proceedings of the National Academy of Sciences',
    url: 'https://doi.org/10.1073/pnas.1205566109',
    finding:
      'Italian and French children with dyslexia read text better when there was extra space between the letters.',
    checked: '2026-12-25',
  },
  galliussi2020: {
    id: 'galliussi2020',
    authors: 'Galliussi et al.',
    year: 2020,
    title:
      'Inter-letter spacing, inter-word spacing, and font with dyslexia-friendly features: testing text readability in people with and without dyslexia',
    where: 'Annals of Dyslexia',
    url: 'https://doi.org/10.1007/s11881-020-00194-x',
    finding:
      'Children read more slowly when the space between letters grew but the space between words did not grow enough with it.',
    checked: '2026-12-25',
  },
  griffiths2016: {
    id: 'griffiths2016',
    authors: 'Griffiths et al.',
    year: 2016,
    title:
      'The effect of coloured overlays and lenses on reading: a systematic review of the literature',
    where: 'Ophthalmic and Physiological Optics',
    url: 'https://doi.org/10.1111/opo.12316',
    finding:
      'A review of 51 publications found no good reason to recommend coloured overlays or lenses for reading difficulties. The better studies showed less benefit.',
    checked: '2026-12-25',
  },
  boeve2026: {
    id: 'boeve2026',
    authors: 'Boeve et al.',
    year: 2026,
    title:
      'Dyslexia Eye Tracking COrpus (DECO): first- and second-language book reading in adults with dyslexia',
    where: 'Behavior Research Methods',
    url: 'https://doi.org/10.3758/s13428-026-03232-5',
    finding:
      'Dutch speakers spent longer on each word when they read in English, their second language. This slowdown was similar with and without dyslexia.',
    checked: '2026-12-25',
  },
  kuperman2025: {
    id: 'kuperman2025',
    authors: 'Kuperman et al.',
    year: 2025,
    title:
      'New data on text reading in English as a second language: the Wave 2 expansion of the Multilingual Eye-Movement Corpus (MECO)',
    where: 'Studies in Second Language Acquisition',
    url: 'https://doi.org/10.1017/S0272263125000105',
    finding:
      'Students read the same English texts in 16 places. By our reading of the chart, those with English as a second language reached about two thirds of the speed of British students on average. Two groups in India reached about three quarters.',
    checked: '2026-12-26',
  },
  bda: {
    id: 'bda',
    authors: 'British Dyslexia Association',
    // The page shows no date. This is the year it was opened.
    year: 2026,
    title: 'Dyslexia checklists',
    where: 'British Dyslexia Association',
    url: 'https://www.bdadyslexia.org.uk/dyslexia/how-is-dyslexia-diagnosed/dyslexia-checklists',
    finding:
      'A checklist cannot tell you if someone is dyslexic. Only a full diagnostic assessment can do that.',
    checked: '2026-12-25',
  },
}
