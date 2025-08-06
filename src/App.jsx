import { BookQuotes } from "./components/BookQuotes";
import { Header } from "./components/Header";
import { ThemeProvider } from "./contexts/ThemeProvider";
import "./App.css"

export const App = () => {
  return (
    <ThemeProvider>
      <div className="app-container">
        <Header />
        <main>
          <BookQuotes />
        </main>
      </div>
    </ThemeProvider>
  );
};