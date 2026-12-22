import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

const filmsInitiaux = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception",
    favori: false,
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic",
    favori: false,
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar",
    favori: true,
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight",
    favori: true,
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator",
    favori: false,
  },
];

function App() {
  const [films, setFilms] = useState(filmsInitiaux);

  const handleAjouter = (nouveauFilm) => {
    setFilms((prev) => [...prev, nouveauFilm]);
  };

  const handleToggleFavori = (id) => {
    setFilms((prev) =>
      prev.map((film) =>
        film.id === id ? { ...film, favori: !film.favori } : film
      )
    );
  };

  const handleSupprimer = (id) => {
    setFilms((prev) => prev.filter((film) => film.id !== id));
  };

  const nombreFavoris = films.filter((film) => film.favori).length;

  return (
    <BrowserRouter>
      <Navbar nombreFavoris={nombreFavoris} />
      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<Accueil totalFilms={films.length} />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                onToggleFavori={handleToggleFavori}
                onSupprimer={handleSupprimer}
              />
            }
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={handleAjouter} />}
          />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={films}
                onToggleFavori={handleToggleFavori}
                onSupprimer={handleSupprimer}
              />
            }
          />
        </Routes>
      </main>
      <footer className="text-center text-muted small py-4 border-top">
        CINÉ+ — Exercice de pratique React JS
      </footer>
    </BrowserRouter>
  );
}

export default App;