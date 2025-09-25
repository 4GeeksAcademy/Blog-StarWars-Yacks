import React, { useEffect, useState, useContext } from "react";
import { FavoritesContext } from "../store/FavoritesContext.jsx";
import {
  getRandomCharacterImage,
  getRandomPlanetImage,
  getRandomVehicleImage,
} from "../utils/getRandomImage.js";

export const Home = () => {
  const { addFavorite } = useContext(FavoritesContext);

  const [people, setPeople] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  // Fetch personajes desde SWAPI.TECH
  useEffect(() => {
    fetch("https://www.swapi.tech/api/people")
      .then((res) => res.json())
      .then((data) => setPeople(data.results || []))
      .catch((err) => console.error(err));
  }, []);

  // Fetch planetas
  useEffect(() => {
    fetch("https://www.swapi.tech/api/planets")
      .then((res) => res.json())
      .then((data) => setPlanets(data.results || []))
      .catch((err) => console.error(err));
  }, []);

  // Fetch vehículos
  useEffect(() => {
    fetch("https://www.swapi.tech/api/vehicles")
      .then((res) => res.json())
      .then((data) => setVehicles(data.results || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-5">

      {/* Characters */}
      <h1 className="text-danger mb-4">Characters</h1>
      <div className="d-flex flex-row flex-nowrap overflow-auto mb-5">
        {people.slice(0, 15).map((item) => (
          <div className="card mx-2" style={{ width: "16rem" }} key={item.uid}>
            <img
              src={getRandomCharacterImage()}
              alt={item.name}
              className="card-img-top"
            />
            <div className="card-body">
              <h6 className="card-title mb-2">{item.name}</h6>
              <a href={`/character/${item.uid}`} className="btn btn-danger btn-sm me-2">
                Learn more
              </a>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() =>
                  addFavorite({ uid: item.uid, name: item.name, type: "character" })
                }
              >
                😈 Save
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Planets */}
      <h1 className="text-success mb-4">Planets</h1>
      <div className="d-flex flex-row flex-nowrap overflow-auto mb-5">
        {planets.map((item) => (
          <div className="card mx-2" style={{ width: "16rem" }} key={item.uid}>
            <img
              src={getRandomPlanetImage()}
              alt={item.name}
              className="card-img-top"
            />
            <div className="card-body">
              <h6 className="card-title mb-2">{item.name}</h6>
              <a href={`/planet/${item.uid}`} className="btn btn-success btn-sm me-2">
                Learn more
              </a>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() =>
                  addFavorite({ uid: item.uid, name: item.name, type: "planet" })
                }
              >
                🪐 Save
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Vehicles */}
      <h1 className="text-primary mb-4">Vehicles</h1>
      <div className="d-flex flex-row flex-nowrap overflow-auto mb-5">
        {vehicles.map((item) => (
          <div className="card mx-2" style={{ width: "16rem" }} key={item.uid}>
            <img
              src={getRandomVehicleImage()}
              alt={item.name}
              className="card-img-top"
            />
            <div className="card-body">
              <h6 className="card-title mb-2">{item.name}</h6>
              <a href={`/vehicle/${item.uid}`} className="btn btn-primary btn-sm me-2">
                Learn more
              </a>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() =>
                  addFavorite({ uid: item.uid, name: item.name, type: "vehicle" })
                }
              >
                🚀 Save
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
