import { useState, useEffect } from 'react';
import { quotes } from '../utils/quotes';

export const BookQuotes = () => {
  // Lista de citas y autores

  // Estado para la cita actual y lista desordenada
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [shuffledQuotes, setShuffledQuotes] = useState([]);
  const [fade, setFade] = useState(true);

  // Efecto para desordenar las citas al cargar el componente
  useEffect(() => {
    const shuffled = [...quotes].sort(() => Math.random() - 0.5);
    setShuffledQuotes(shuffled);
  }, []);

  // Funciones para navegar entre citas
  const nextQuote = () => {
    setFade(false)
    setTimeout(()=> {
      setCurrentQuoteIndex((prevIndex) => 
        prevIndex === shuffledQuotes.length - 1 ? 0 : prevIndex + 1
      );
      setFade(true)
    }, 300)
  };

  const prevQuote = () => {
    setCurrentQuoteIndex((prevIndex) => 
      prevIndex === 0 ? shuffledQuotes.length - 1 : prevIndex - 1
    );
  };

  if (shuffledQuotes.length === 0) {
    return <div>Cargando citas...</div>;
  }

  return (
    <div className="quote-container">
      <div className={`quote-box ${fade ? 'fade-in' : 'fade-out'}`}>
        <p className="quote-text">"{shuffledQuotes[currentQuoteIndex].quote}"</p>
        <p className="quote-author">- {shuffledQuotes[currentQuoteIndex].author}</p>
      </div>
      <div className="navigation-buttons">
        <button className="nav-button prev-button" onClick={prevQuote}>
          ←
        </button>
        <button className="nav-button next-button" onClick={nextQuote}>
          →
        </button>
      </div>
    </div>
  );
};