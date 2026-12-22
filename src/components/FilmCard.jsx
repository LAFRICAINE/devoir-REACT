function FilmCard({ film, onToggleFavori, onSupprimer }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={film.image}
        alt={film.titre}
        className="card-img-top"
        style={{ height: "230px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column p-2">
        <div className="fw-bold small">{film.titre}</div>
        <div className="text-muted" style={{ fontSize: "0.75rem" }}>
          {film.realisateur}
        </div>
        <div className="text-muted mb-1" style={{ fontSize: "0.75rem" }}>
          {film.annee} · {film.genre}
        </div>
        <div className="small mb-2">
          <i className="bi bi-star-fill text-warning me-1"></i>
          {film.note}/10
        </div>

        <div className="mt-auto d-flex justify-content-between gap-1">
          <button
            type="button"
            className={`btn btn-sm ${
              film.favori ? "btn-danger" : "btn-outline-danger"
            }`}
            onClick={() => onToggleFavori(film.id)}
          >
            <i
              className={`bi ${film.favori ? "bi-heart-fill" : "bi-heart"} me-1`}
            ></i>
            Favori
          </button>
          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => onSupprimer(film.id)}
          >
            <i className="bi bi-trash me-1"></i>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilmCard;