import { useState } from 'react';
import Header from './components/Header.jsx';
import Greeting from './components/Greeting.jsx';
import Counter from './components/Counter.jsx';
import Homework from './components/Homework.jsx';
import Footer from './components/Footer.jsx';

function App() {
  // Theme ki state yahan hai, kyunki Header (button) aur poora page (colors) dono ko chahiye
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? 'app dark' : 'app'}>
      <Header
        title='Bootcamp Notice Board'
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />

      <main>
        <Greeting />
        <Counter />
        <Homework />
      </main>

      <Footer />
    </div>
  );
}

export default App;
