import type { ActivityId } from '../scoring/types'

export interface Option {
  id: string
  label: string
}

/** An item with one right answer. `clip` is a file name in public/audio, without the ending. */
export interface ChoiceItem {
  id: string
  prompt: string
  options: readonly [Option, Option, Option]
  answer: string
  clip?: string
}

/** An everyday question. Options run from the strongest answer (2 points) to the weakest (0). */
export interface EverydayItem {
  id: string
  prompt: string
  options: readonly [Option, Option, Option]
}

/** The options in the order given; ids are the labels, so stored answers stay readable. */
const words = (...labels: [string, string, string]): ChoiceItem['options'] =>
  labels.map((label) => ({ id: label, label })) as unknown as ChoiceItem['options']

const frequency: EverydayItem['options'] = [
  { id: 'often', label: 'Often' },
  { id: 'sometimes', label: 'Sometimes' },
  { id: 'rarely', label: 'Rarely or never' },
]

export const everydayItems: readonly EverydayItem[] = [
  {
    id: 'everyday-school',
    prompt: 'As a child, was learning to read harder for you than for most of your class?',
    options: [
      { id: 'much', label: 'Yes, much harder' },
      { id: 'bit', label: 'A bit harder' },
      { id: 'no', label: 'No' },
    ],
  },
  {
    id: 'everyday-pace',
    prompt: 'When you and other people read the same page, do you finish later than they do?',
    options: frequency,
  },
  {
    id: 'everyday-again',
    prompt: 'Do you go back over a paragraph because the words did not make sense the first time?',
    options: frequency,
  },
  {
    id: 'everyday-spelling',
    prompt: 'Do you stop and wonder how to spell words that you use every week?',
    options: frequency,
  },
  {
    id: 'everyday-avoid',
    prompt: 'Do you put a job off because it means a lot of reading?',
    options: frequency,
  },
  {
    id: 'everyday-family',
    prompt: 'Does a parent, brother or sister of yours find reading or spelling hard?',
    options: [
      { id: 'clearly', label: 'Yes, clearly' },
      { id: 'maybe', label: 'Perhaps a little' },
      { id: 'no', label: 'No' },
    ],
  },
]

/**
 * Rhymes where the spelling points to the wrong word, then words with one sound taken away.
 * Every word is common and works in Indian, British and American English.
 */
export const soundItems: readonly ChoiceItem[] = [
  {
    id: 'rhyme-bear',
    prompt: 'Which word rhymes with “bear”?',
    options: words('near', 'chair', 'clear'),
    answer: 'chair',
    clip: 'rhyme-bear',
  },
  {
    id: 'rhyme-blue',
    prompt: 'Which word rhymes with “blue”?',
    options: words('shoe', 'blow', 'toe'),
    answer: 'shoe',
    clip: 'rhyme-blue',
  },
  {
    id: 'rhyme-said',
    prompt: 'Which word rhymes with “said”?',
    options: words('paid', 'raid', 'bed'),
    answer: 'bed',
    clip: 'rhyme-said',
  },
  {
    id: 'cut-slip',
    prompt: 'Say “slip”. Take away the “l” sound. Which word is left?',
    options: words('lip', 'sip', 'sit'),
    answer: 'sip',
    clip: 'cut-slip',
  },
  {
    id: 'cut-clamp',
    prompt: 'Say “clamp”. Take away the “l” sound. Which word is left?',
    options: words('clap', 'lamp', 'camp'),
    answer: 'camp',
    clip: 'cut-clamp',
  },
  {
    id: 'cut-blend',
    prompt: 'Say “blend”. Take away the “n” sound. Which word is left?',
    options: words('bled', 'bend', 'lend'),
    answer: 'bled',
    clip: 'cut-blend',
  },
  {
    id: 'cut-cold',
    prompt: 'Say “cold”. Take away the “l” sound. Which word is left?',
    options: words('cod', 'code', 'old'),
    answer: 'code',
    clip: 'cut-cold',
  },
  {
    id: 'cut-next',
    prompt: 'Say “next”. Take away the “k” sound inside it. Which word is left?',
    options: words('net', 'text', 'nest'),
    answer: 'nest',
    clip: 'cut-next',
  },
]

export const soundPractice: ChoiceItem = {
  id: 'practice-sounds',
  prompt: 'Say “stop”. Take away the “s” sound. Which word is left?',
  options: words('top', 'shop', 'stock'),
  answer: 'top',
  clip: 'practice-sounds',
}

const soundsLikeAWord = 'Which one sounds like a real word when you say it?'

/** None of these is a real word. One in each row is a real word in sound only. */
export const madeUpItems: readonly ChoiceItem[] = [
  { id: 'madeup-leaf', prompt: soundsLikeAWord, options: words('leeb', 'leef', 'leem'), answer: 'leef' },
  { id: 'madeup-train', prompt: soundsLikeAWord, options: words('trane', 'trame', 'trabe'), answer: 'trane' },
  { id: 'madeup-hope', prompt: soundsLikeAWord, options: words('hoab', 'hoaf', 'hoap'), answer: 'hoap' },
  { id: 'madeup-germ', prompt: soundsLikeAWord, options: words('jurb', 'jurm', 'jurl'), answer: 'jurm' },
  { id: 'madeup-quick', prompt: soundsLikeAWord, options: words('kwick', 'kwib', 'kwiv'), answer: 'kwick' },
  { id: 'madeup-choose', prompt: soundsLikeAWord, options: words('chool', 'choof', 'chooz'), answer: 'chooz' },
  { id: 'madeup-circle', prompt: soundsLikeAWord, options: words('serble', 'serkle', 'serfle'), answer: 'serkle' },
  { id: 'madeup-once', prompt: soundsLikeAWord, options: words('wunce', 'wunch', 'wunge'), answer: 'wunce' },
]

export const madeUpPractice: ChoiceItem = {
  id: 'practice-madeup',
  prompt: soundsLikeAWord,
  options: words('skoom', 'skool', 'skoof'),
  answer: 'skool',
}

const spellIt = 'Listen to the made-up word. Which spelling fits it?'

/** The clip says one made-up word, twice. */
export const listenItems: readonly ChoiceItem[] = [
  { id: 'listen-plig', prompt: spellIt, options: words('blig', 'plik', 'plig'), answer: 'plig', clip: 'listen-plig' },
  { id: 'listen-shoam', prompt: spellIt, options: words('shoam', 'choam', 'shoan'), answer: 'shoam', clip: 'listen-shoam' },
  { id: 'listen-grame', prompt: spellIt, options: words('crame', 'grame', 'grabe'), answer: 'grame', clip: 'listen-grame' },
  { id: 'listen-strund', prompt: spellIt, options: words('stund', 'strud', 'strund'), answer: 'strund', clip: 'listen-strund' },
  { id: 'listen-gleech', prompt: spellIt, options: words('gleech', 'gleesh', 'kleech'), answer: 'gleech', clip: 'listen-gleech' },
  { id: 'listen-mibbet', prompt: spellIt, options: words('mippet', 'mibbet', 'mibbel'), answer: 'mibbet', clip: 'listen-mibbet' },
]

export const listenPractice: ChoiceItem = {
  id: 'practice-listen',
  prompt: spellIt,
  options: words('vop', 'zot', 'zop'),
  answer: 'zop',
  clip: 'practice-listen',
}

/** Two grids of 36 numbers, 4 rows of 9, as in the study the time is shown beside. */
export const namingRounds = [
  {
    id: 'naming-1',
    rows: ['247987248', '782495785', '929249457', '298754585'],
  },
  {
    id: 'naming-2',
    rows: ['282454284', '729278929', '854797578', '497545895'],
  },
] as const
export const namingPractice = '52948'

/** Clip for "can you hear this?" before the check starts. */
export const soundTestClip = 'sound-test'

/** Number of steps inside each activity, after its introduction. */
export const activityOrder: readonly { id: ActivityId; title: string; steps: number }[] = [
  { id: 'everyday', title: 'Everyday reading', steps: everydayItems.length },
  { id: 'sounds', title: 'Sounds in words', steps: soundItems.length },
  { id: 'madeup', title: 'Made-up words', steps: madeUpItems.length },
  { id: 'naming', title: 'Naming numbers', steps: namingRounds.length },
  { id: 'listen', title: 'Hear it, spell it', steps: listenItems.length },
  // One step for the text, then its questions.
  { id: 'reading', title: 'A short text', steps: 5 },
]
