import wordlist from './wordlist.ts';

import { Color } from './types.ts';

/**
 * Finds all matches following Wordle's color rules
 */
const search = (correctWord: string, colors: Color[]): string[] => {
  return wordlist.filter((word) => {
    const letterCounts: Record<string, number> = {};

    // accounts for duplicate letters
    for (const letter of correctWord)
      letterCounts[letter] = (letterCounts[letter] || 0) + 1;

    for (let i = 0; i < word.length; i++) {
      const targetColor = colors[i];

      const currentLetter = word[i];
      const correctLetter = correctWord[i];

      switch (targetColor) {
        // letter shows up in the same position
        case Color.Green:
          if (!letterCounts[currentLetter]) return;
          if (currentLetter !== correctLetter) return;
          letterCounts[currentLetter]--;
          break;

        // shows up in the word but NOT in the current position
        case Color.Yellow:
          if (!letterCounts[currentLetter]) return;
          if (currentLetter === correctLetter) return;
          letterCounts[currentLetter]--;

          break;

        // make sure this letter doesn't show up in the word at all
        case Color.Gray:
        default:
          if (correctWord.includes(currentLetter)) return;
          break;
      }
    }

    return true;
  });
};

export default {
  search,
};
