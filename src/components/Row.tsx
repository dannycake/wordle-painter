import words from '../painter/words.ts';
import { CorrectContext } from '../context/CorrectContext.ts';
import { useCallback, useContext, useEffect, useState } from 'react';
import { shuffle } from '../helpers/utils.ts';

import { Color } from '../painter/types.ts';
import { Square } from './Square.tsx';

const COLOR_ORDER = [Color.Gray, Color.Green, Color.Yellow];
const INVALID_CHARACTER = '—';

const getNextColor = (current: Color) => {
  const currentIndex = COLOR_ORDER.indexOf(current);
  return COLOR_ORDER[(currentIndex + 1) % COLOR_ORDER.length];
};

interface RowProps {
  mouseDown: boolean;
}

export const Row = ({ mouseDown }: RowProps) => {
  const correctWord = useContext(CorrectContext);
  const [word, setWord] = useState<string>(INVALID_CHARACTER.repeat(5));
  const [colors, setColors] = useState<Color[]>(Array(5).fill(Color.Gray));

  /**
   * Finds a random match using the color options from the Wordle list
   */
  const findWord = useCallback(() => {
    const results = shuffle(words.search(correctWord, colors) || []);
    setWord(results[0] || INVALID_CHARACTER.repeat(5));
  }, [colors, correctWord]);

  /**
   * Applies new color to the specific square and updates the found word
   */
  const applyColor = (index: number) => {
    setColors((prev) => {
      const newColors = [...prev];
      newColors[index] = getNextColor(newColors[index]);
      return newColors;
    });

    findWord();
  };

  /**
   * Handles mouse events
   */
  const onMouseDown = (index: number) => applyColor(index);
  const onMouseEnter = (index: number) =>
    mouseDown ? applyColor(index) : null;

  /**
   * Re-render if the user specifies a new correct word
   */
  useEffect(findWord, [correctWord, findWord]);

  return (
    <div className={word.includes(INVALID_CHARACTER) ? 'invalid' : 'valid'}>
      {...Array.from({ length: 5 })
        .fill(0) // since map ignores null entries
        .map((_, i) => (
          <Square
            onMouseDown={() => onMouseDown(i)}
            onMouseEnter={() => onMouseEnter(i)}
            color={colors[i] || Color.Gray}
            letter={word[i]}
          />
        ))}
      <br />
    </div>
  );
};
