import React, { useEffect, useState, useContext } from "react";
import { FavoritesContext } from "../store/FavoritesContext.jsx";

// Imágenes locales
import character1 from "../assets/fallbacks/img/Character/character1.jpg";
import character2 from "../assets/fallbacks/img/Character/character2.png";
import character3 from "../assets/fallbacks/img/Character/character3.png";

import planeta1 from "../assets/fallbacks/img/Planets/planeta1.jpg";
import planeta2 from "../assets/fallbacks/img/Planets/planeta2.jpg";
import planeta3 from "../assets/fallbacks/img/Planets/planeta3.jpg";

import nave1 from "../assets/fallbacks/img/Naves/nave1.png";
import nave2 from "../assets/fallbacks/img/Naves/nave2.jpg";
import nave3 from "../assets/fallbacks/img/Naves/nave3.png";

export const Home = () => {
  const { addFavorite } = useContext(FavoritesContext);

  const [people, setPeople] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  // Helpers
  const characterImgs = [character1, character2, character3];
  const planetImgs = [planeta1, planeta2, planeta3];
  const vehicleImgs = [nave1, nave2, nave3];

  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Fetch
  useEffect(() => {
    fetch("https://www.swapi.tech/api/people?page=1&limit=27")
      .then((res) => res.json())
      .then((data) => setPeople(data.results));

    fetch("https://www.swapi.tech/api/planets?page=1&limit=27")
      .then((res) => res.json())
      .then((data) => setPlanets(data.results));

    fetch("https://www.swapi.tech/api/vehicles?page=1&limit=27")
      .then((res) => res.json())
      .then((data) => setVehicles(data.results));
  }, []);

  return (
    <div className="container mt-5">
      {/* Characters */}
      <h1 className="text-danger mb-4">Characters</h1>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mb-5">
        {people.map((item) => (
          <div className="col" key={item.uid}>
            <div className="card h-100">
              <img src={getRandom(characterImgs)} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <a href={`/character/${item.uid}`} className="btn btn-outline-primary me-2">
                  Learn more!
                </a>
                <button
                  className="btn btn-outline-warning"
                  onClick={() =>
                    addFavorite({ uid: item.uid, name: item.name, type: "character" })
                  }
                >
                  ⭐ Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Planets */}
      <h1 className="text-success mb-4">Planets</h1>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mb-5">
        {planets.map((item) => (
          <div className="col" key={item.uid}>
            <div className="card h-100">
              <img src={getRandom(planetImgs)} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <a href={`/planet/${item.uid}`} className="btn btn-outline-success me-2">
                  Learn more!
                </a>
                <button
                  className="btn btn-outline-warning"
                  onClick={() =>
                    addFavorite({ uid: item.uid, name: item.name, type: "planet" })
                  }
                >
                  ⭐ Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Vehicles */}
      <h1 className="text-primary mb-4">Vehicles</h1>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mb-5">
        {vehicles.map((item) => (
          <div className="col" key={item.uid}>
            <div className="card h-100">
              <img src={getRandom(vehicleImgs)} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <a href={`/vehicle/${item.uid}`} className="btn btn-outline-primary me-2">
                  Learn more!
                </a>
                <button
                  className="btn btn-outline-warning"
                  onClick={() =>
                    addFavorite({ uid: item.uid, name: item.name, type: "vehicle" })
                  }
                >
                  ⭐ Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
