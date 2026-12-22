
import FilmList from "../components/FilmList";

function Favoris({ films, onToggleFavori, onSupprimer }) {
  const favoris = films.filter((film) => film.favori);

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      <FilmList
        films={favoris}
        onToggleFavori={onToggleFavori}
        onSupprimer={onSupprimer}
        messageVide="Aucun film favori."
      />
    </div>
  );
}

export default Favoris;