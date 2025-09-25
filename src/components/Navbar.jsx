import React, { useContext, useState } from "react";
import { FavoritesContext } from "../store/FavoritesContext.jsx";
import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
  const { favorites, removeFavorite } = useContext(FavoritesContext);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  // Buscar en SWAPI.tech
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    try {
      const endpoints = ["people", "planets", "vehicles"];
      let combinedResults = [];

      for (const endpoint of endpoints) {
        const res = await fetch(`https://www.swapi.tech/api/${endpoint}?name=${value}`);
        const data = await res.json();
        if (data.result) {
          combinedResults = [
            ...combinedResults,
            ...data.result.map((item) => ({
              uid: item.uid,
              name: item.properties?.name || item.name,
              type: endpoint.slice(0, -1), // people → person, planets → planet
            })),
          ];
        }
      }

      setResults(combinedResults);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const handleSelect = (item) => {
    setQuery("");
    setResults([]);
    navigate(`/${item.type}/${item.uid}`);
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      {/* Logo */}
      <Link className="navbar-brand text-warning" to="/">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Star_Wars_Logo.svg"
          alt="Star Wars"
          height="40"
        />
      </Link>

      {/* Barra de búsqueda */}
      <div className="position-relative me-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search Star Wars..."
          value={query}
          onChange={handleSearch}
        />
        {results.length > 0 && (
          <ul className="list-group position-absolute w-100" style={{ top: "100%", zIndex: 1000 }}>
            {results.map((item, index) => (
              <li
                key={index}
                className="list-group-item list-group-item-action"
                onClick={() => handleSelect(item)}
                style={{ cursor: "pointer" }}
              >
                {item.name} ({item.type})
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Dropdown Favoritos */}
      <div className="dropdown">
        <button
          className="btn btn-warning dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          🌑 Favorites ({favorites.length})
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
                <Link to={`/${fav.type}/${fav.uid}`} className="text-decoration-none">
                  {fav.name} ({fav.type})
                </Link>
                <button
                  className="btn btn-sm btn-danger ms-2"
                  onClick={() => removeFavorite(fav.uid, fav.type)}
                >
                  ❌
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </nav>
  );
};
