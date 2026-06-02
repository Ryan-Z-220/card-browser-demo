import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import "./App.css";

function App() {
  const [cards, setCards] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchCards() {
      const { data, error } = await supabase
        .from("anime_cards")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setErrorMessage("Failed to load anime cards from database.");
      } else {
        setCards(data);
      }

      setLoading(false);
    }

    fetchCards();
  }, []);

  const filteredCards = cards.filter((card) => {
    const text = `${card.title} ${card.content} ${card.category}`.toLowerCase();
    return text.includes(searchText.toLowerCase());
  });

  return (
    <main className="page">
      <section className="hero">
        <h1>Anime Card Browser</h1>
        <p>Search anime notes stored in a Supabase database.</p>

        <input
          className="search-input"
          type="text"
          placeholder="Search by title, content, or category..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      {loading && <p className="status-text">Loading cards...</p>}

      {errorMessage && <p className="error-text">{errorMessage}</p>}

      {!loading && !errorMessage && (
        <section className="card-grid">
          {filteredCards.map((card) => (
            <article className="card" key={card.id}>
              {card.image_url && (
                <img className="card-image" src={card.image_url} alt={card.title} />
              )}

              <span className="category">{card.category}</span>
              <h2>{card.title}</h2>
              <p>{card.content}</p>
            </article>
          ))}
        </section>
      )}

      {!loading && filteredCards.length === 0 && (
        <p className="status-text">No cards found.</p>
      )}
    </main>
  );
}

export default App;