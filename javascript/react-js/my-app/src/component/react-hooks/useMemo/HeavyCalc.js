import React, { useMemo, useState } from 'react';

const HeavyCalc = () => {
  const [num, setNum] = useState(1);
  const [text, setText] = useState('');

  const heavyCalculation = (n) => {
    console.log('heavy calculation Running...');
    for (let i = 0; i < 100000000; i++) {
      // simulate a costly computation
    }
    return n * 2;
  };

  const result = useMemo(() => heavyCalculation(num), [num]);

  return (
    <div>
      <h2>Result: {result}</h2>
      <button onClick={() => setNum(num + 1)}>increase Number</button>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here"
      />
    </div>
  );
};

export default HeavyCalc;