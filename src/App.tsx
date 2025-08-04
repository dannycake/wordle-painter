import { useState } from 'react';
import { CorrectContext } from './context/CorrectContext.ts';

import { Grid } from './components/Grid.tsx';

import './styles/App.css';

function App() {
  const [correctWord, setCorrectWord] = useState('slate');

  // TODO: use the current word of the day from
  // https://www.nytimes.com/svc/wordle/v2/2025-08-04.json

  return (
    <>
      <h1>Wordle Painter</h1>
      <CorrectContext value={correctWord}>
        <Grid />
      </CorrectContext>
      <input
        className={'correct-word'}
        placeholder={correctWord}
        defaultValue={correctWord}
        type={'text'}
        maxLength={5}
        onInput={(input) => {
          const { value } = input.target as HTMLInputElement;
          const newWord: string = value.toLowerCase().replace(/[^a-z]/g, '');

          if (newWord.length === 5) setCorrectWord(newWord);
        }}
      />
    </>
  );
}

export default App;
