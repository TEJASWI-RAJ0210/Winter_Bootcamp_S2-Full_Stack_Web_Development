// Props: title (text), isDark (true/false), onToggleTheme (function)
function Header({ title, isDark, onToggleTheme }) {
  return (
    <header className='site-header'>
      <h2 className='brand'>{title}</h2>
      <button className='btn btn-ghost' onClick={onToggleTheme}>
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>
    </header>
  );
}

export default Header;
