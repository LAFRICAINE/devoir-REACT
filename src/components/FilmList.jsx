import FilmCard from "./FilmCard";

function FilmList({ films, onToggleFavori, onSupprimer, messageVide }) {
  if (films.length === 0) {
    return <div className="alert alert-light border">{messageVide}</div>;
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
      {films.map((film) => (
        <div className="col" key={film.id}>
          <FilmCard
            film={film}
            onToggleFavori={onToggleFavori}
            onSupprimer={onSupprimer}
          />
        </div>
      ))}
    </div>
  );
}

export default FilmList;