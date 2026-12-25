import type { ChoiceItem } from './activities'

/** Written for this check. Everyday words, one new fact per sentence, nothing people know already. */
export const passage: readonly string[] = [
  'Every evening, the last bus of route 14 stops at a small depot near the river. Before the lights go out, Asha walks through the bus with a torch and a blue box. She is looking for things that people have left behind.',
  'Most days she finds umbrellas. In the rainy months she can fill the whole box with them. But she has also found a violin, a cake with candles, and once a pair of new shoes, still in their paper.',
  'Each thing gets a card with three facts: the date, the bus and the seat. The box then goes to an office above the ticket hall. People have thirty days to come and ask. They must describe the thing before they see it, because one black umbrella looks like every other black umbrella.',
  'About half of the things go home again. The rest go to a school that runs a repair club on Saturdays. The students mend what they can and sell it at the winter fair. Last year the money paid for a new bench at the bus stop. The bench has a small sign: Found on route 14.',
]

export const passageWords = passage.join(' ').split(/\s+/).length

export const passageItems: readonly ChoiceItem[] = [
  {
    id: 'reading-carries',
    prompt: 'What does Asha carry through the bus?',
    options: [
      { id: 'torch-box', label: 'A torch and a blue box' },
      { id: 'broom-bag', label: 'A broom and a large bag' },
      { id: 'phone-list', label: 'A phone and a list' },
    ],
    answer: 'torch-box',
  },
  {
    id: 'reading-card',
    prompt: 'What is written on the card?',
    options: [
      { id: 'owner', label: 'The owner’s name and phone number' },
      { id: 'date-bus-seat', label: 'The date, the bus and the seat' },
      { id: 'colour-price', label: 'The colour, the size and the price' },
    ],
    answer: 'date-bus-seat',
  },
  {
    id: 'reading-back',
    prompt: 'What must people do to get their thing back?',
    options: [
      { id: 'ticket', label: 'Show their bus ticket' },
      { id: 'fee', label: 'Pay a small amount' },
      { id: 'describe', label: 'Describe it before they see it' },
    ],
    answer: 'describe',
  },
  {
    id: 'reading-money',
    prompt: 'What did the money from the fair pay for last year?',
    options: [
      { id: 'tools', label: 'Tools for the repair club' },
      { id: 'bench', label: 'A bench at the bus stop' },
      { id: 'office', label: 'A larger office' },
    ],
    answer: 'bench',
  },
]
