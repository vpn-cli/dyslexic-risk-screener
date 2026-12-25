import {
  listenPractice,
  madeUpPractice,
  soundPractice,
  type ChoiceItem,
} from '../../content/activities'
import type { ActivityId } from '../../scoring/types'

interface Introduction {
  what: readonly string[]
  /** Says no more than the findings in content/sources.ts. */
  why: string
  /** `because` follows "Yes." or "Not that one." */
  practice?: { item: ChoiceItem; because: string }
}

export const introductions: Record<ActivityId, Introduction> = {
  everyday: {
    what: [
      'Here are six questions about reading in your own life.',
      'Pick the answer that fits best, even if it does not fit perfectly.',
    ],
    why: 'When adults answer questions about their own reading history, their answers fit fairly well with how they read.',
  },
  sounds: {
    what: [
      'Here are eight short questions about how words sound, not how they are spelled.',
      'Some ask for a rhyme. Others ask you to take one sound out of a word.',
      'It helps to say the words to yourself.',
    ],
    why: 'Working with the sounds in words can be harder with dyslexia. In adults the difference is small, so doing well here says little.',
    practice: { item: soundPractice, because: '“Stop” without the “s” sound is “top”.' },
  },
  madeup: {
    what: [
      'You see three made-up words. None of them is spelled like a real word.',
      'But one of them sounds like a real word when you say it. Pick that one.',
      'There are eight sets.',
    ],
    why: 'You cannot know a made-up word by heart. So this shows how you turn letters into sounds.',
    practice: { item: madeUpPractice, because: '“Skool” sounds just like “school”.' },
  },
  naming: {
    what: [
      'You see four rows of numbers. Say them aloud one by one, from left to right.',
      'Go as fast as you can without mistakes.',
      'There are two short rounds. Only the time is kept. Nothing is recorded.',
    ],
    why: 'On average, people with dyslexia are slower at naming rows of familiar things, such as numbers.',
  },
  listen: {
    what: [
      'You hear a made-up word, said twice. Pick the spelling that fits it.',
      'There are six words. You can play each one again.',
    ],
    why: 'It links a sound that you hear to the letters that stand for it.',
    practice: { item: listenPractice, because: 'The word was “zop”.' },
  },
  reading: {
    what: [
      'You read a short text quietly, at your normal speed.',
      'Then the text goes away, and you answer four questions about it.',
    ],
    why: 'It shows your own reading speed, on a text that you understood.',
  },
}
