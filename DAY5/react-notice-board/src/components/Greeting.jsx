import { useState } from 'react';

function Greeting() {
  const [name, setName] = useState('');       // input box mein jo likha hai
  const [message, setMessage] = useState(''); // button dabane ke baad ka message

  function handleGreet() {
    const cleanName = name.trim();

    if (cleanName === '') {
      setMessage('Pehle apna naam toh likho!');
    } else {
      setMessage(`Namaste ${cleanName}! Bootcamp mein aapka swagat hai.`);
    }
  }

  return (
    <section className='block'>
      <h1>Welcome to the bootcamp</h1>
      <p className='lead'>Apna naam likho aur button dabao. Page tumhe greet karega.</p>

      <div className='row'>
        <input
          type='text'
          placeholder='Apna naam likho'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className='btn' onClick={handleGreet}>
          Greet me
        </button>
      </div>

      <p className='message'>{message}</p>
    </section>
  );
}

export default Greeting;
