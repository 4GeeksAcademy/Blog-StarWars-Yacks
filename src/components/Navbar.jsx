import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FavoritesContext } from "../store/FavoritesContext.jsx";

export const Navbar = () => {
  const { favorites, removeFavorite } = useContext(FavoritesContext);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate();

  // 🔄 Aplica clases al body cuando cambia el modo
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Buscar personajes
  useEffect(() => {
    if (query.length > 2) {
      fetch(`https://www.swapi.tech/api/people/?name=${query}`)
        .then((res) => res.json())
        .then((data) => setResults(data.result || []))
        .catch(() => setResults([]));
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (uid) => {
    navigate(`/character/${uid}`);
    setQuery("");
    setResults([]);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg px-4 ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
      }`}
    >
      {/* Enlace al Home */}
      <Link to="/" className="navbar-brand fw-bold">
        Star Wars
      </Link>

      {/* Buscador */}
      <div className="position-relative mx-auto">
        <input
          className="form-control"
          type="text"
          placeholder="Search Star Wars..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: "250px" }}
        />
        {results.length > 0 && (
          <ul className="list-group position-absolute mt-1 w-100 shadow">
            {results.map((r) => (
              <li
                key={r.uid}
                className="list-group-item list-group-item-action"
                style={{ cursor: "pointer" }}
                onClick={() => handleSelect(r.uid)}
              >
                {r.properties?.name || r.name} (character)
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Botones */}
      <div className="d-flex align-items-center gap-3">
        {/* Toggle Dark/Light */}
        <button
          className="btn btn-sm btn-outline-warning"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Favoritos */}
        <div className="dropdown">
          <button
            className="btn btn-warning dropdown-toggle d-flex align-items-center"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{ fontWeight: "bold" }}
          >
            ⭐ Favorites ({favorites.length})
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            {favorites.length === 0 ? (
              <li className="dropdown-item text-muted">No favorites yet</li>
            ) : (
              favorites.map((fav, index) => (
                <li
                  key={index}
                  className="dropdown-item d-flex justify-content-between align-items-center"
                >
                  <Link
                    to={`/${fav.type}/${fav.uid}`}
                    className="text-decoration-none"
                  >
                    {fav.name}
                  </Link>
                  <button
                    className="btn btn-sm btn-outline-danger ms-2"
                    onClick={() => removeFavorite(fav)}
                  >
                    ❌
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

