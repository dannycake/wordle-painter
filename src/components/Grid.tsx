import { useEffect, useState } from 'react';

import { Row } from './Row.tsx';

export const Grid = () => {
  const [mouseDown, setMouseDown] = useState(false);

  useEffect(() => {
    const handleMouseUp = () => setMouseDown(false);
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const handleMouseDown = () => setMouseDown(true);

  return (
    <div onMouseDown={handleMouseDown}>
      {Array.from({ length: 6 }, (_, row) => (
        <Row key={row} mouseDown={mouseDown} />
      ))}
    </div>
  );
};
