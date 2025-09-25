import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRandomPlanetImage } from "../utils/getRandomImage.js";

export const PlanetDetail = () => {
  const { uid } = useParams();
  const [planet, setPlanet] = useState(null);
  const [planetImage] = useState(getRandomPlanetImage());

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/planets/${uid}`)
      .then((res) => res.json())
      .then((data) => setPlanet(data.result))
      .catch((err) => console.error(err));
  }, [uid]);

  if (!planet) return <div className="text-center mt-5">Loading...</div>;

  const { description, properties } = planet;
  const { name, diameter, climate, population, terrain, orbital_period, rotation_period } = properties;

  return (
    <div className="container mt-5">
      <div className="row align-items-center mb-4">
        <div className="col-md-5 text-center">
          <img src={planetImage} alt={name} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-7">
          <h1 className="text-success">{name}</h1>
          <p className="lead">{description || "A planet within the Star Wars galaxy."}</p>
        </div>
      </div>

      <hr />
      <div className="row text-center fw-bold text-success">
        <div className="col">Diameter<br /><span className="fw-normal">{diameter}</span></div>
        <div className="col">Climate<br /><span className="fw-normal">{climate}</span></div>
        <div className="col">Population<br /><span className="fw-normal">{population}</span></div>
        <div className="col">Terrain<br /><span className="fw-normal">{terrain}</span></div>
        <div className="col">Orbital Period<br /><span className="fw-normal">{orbital_period}</span></div>
        <div className="col">Rotation Period<br /><span className="fw-normal">{rotation_period}</span></div>
      </div>
    </div>
  );
};
