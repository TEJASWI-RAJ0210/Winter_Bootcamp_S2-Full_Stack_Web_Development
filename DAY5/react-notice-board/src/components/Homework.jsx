import { useState } from 'react';

function Homework() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Profile page finish karo' },
    { id: 2, text: 'JavaScript notes padho' },
  ]);
  const [newTask, setNewTask] = useState('');

  function handleAdd(e) {
    e.preventDefault(); // page reload hone se roko

    const text = newTask.trim();
    if (text === '') return;

    // Purani array ko copy karke (spread) usme naya task jodte hain
    setTasks([...tasks, { id: Date.now(), text: text }]);
    setNewTask('');
  }

  function handleDelete(id) {
    // Jis task ki id match kare, usko chhodkar baaki sab rakho
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <section className='block'>
      <h2>Homework list</h2>
      <p className='lead'>Aaj ka homework add karo. Ho jaye toh delete kar do.</p>

      <form className='row' onSubmit={handleAdd}>
        <input
          type='text'
          placeholder='Jaise: React notes banao'
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type='submit' className='btn'>
          Add task
        </button>
      </form>

      <ul className='tasks'>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.text}</span>
            <button className='delete-btn' onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className='message'>Abhi koi task nahi hai. Upar se ek add karo.</p>
      )}
    </section>
  );
}

export default Homework;
