import { Color } from '../painter/types.ts';

interface SquareProps {
  letter: string;
  color: Color;
  onMouseDown: React.MouseEventHandler<HTMLDivElement>;
  onMouseEnter: React.MouseEventHandler<HTMLDivElement>;
}

export const Square = (props: SquareProps) => {
  const { color, letter, onMouseDown, onMouseEnter } = props;

  return (
    <div
      className={'square'}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      style={{
        background: `var(--square-${color})`,
      }}
    >
      <p className={'letter'}>{letter}</p>
    </div>
  );
};
