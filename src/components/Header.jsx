import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.js';

export const Header = () => {
  const { theme, changeTheme } = useContext(ThemeContext);

  return (
    <header className="app-header">
      <h1>Book Quotes</h1>
      <div className="buttons-container">
        <div className="theme-buttons">
            <button 
            onClick={() => changeTheme('dark')} 
            className={theme === 'dark' ? 'active' : ''}
            >
            Emo vibes
            </button>
            <button 
            onClick={() => changeTheme('rosePine')} 
            className={theme === 'rosePine' ? 'active' : ''}
            >
            Rose Pine
            </button>
            <button 
            onClick={() => changeTheme('futurePunk')} 
            className={theme === 'futurePunk' ? 'active' : ''}
            >
            Evangelion
            </button>
        </div>
      </div>
    </header>
  );
};
