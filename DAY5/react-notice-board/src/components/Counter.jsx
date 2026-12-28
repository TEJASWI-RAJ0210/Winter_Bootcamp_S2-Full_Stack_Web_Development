import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className='block'>
      <h2>Attendance counter</h2>
      <p className='lead'>Class mein kitne students aaye? Plus aur minus se count badlo.</p>

      <div className='row'>
        <button
          className='btn btn-round'
          onClick={() => setCount(count > 0 ? count - 1 : 0)}
          aria-label='Decrease'
        >
          -
        </button>

        <span className='count'>{count}</span>

        <button
          className='btn btn-round'
          onClick={() => setCount(count + 1)}
          aria-label='Increase'
        >
          +
        </button>

        <button className='btn btn-ghost' onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </section>
  );
}

export default Counter;
