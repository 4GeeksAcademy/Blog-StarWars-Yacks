import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRandomCharacterImage } from "../utils/getRandomImage.js";

export const CharacterDetail = () => {
  const { uid } = useParams();
  const [character, setCharacter] = useState(null);
  const [charImage] = useState(getRandomCharacterImage());

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/people/${uid}`)
      .then((res) => res.json())
      .then((data) => setCharacter(data.result))
      .catch((err) => console.error(err));
  }, [uid]);

  if (!character) return <div className="text-center mt-5">Loading...</div>;

  const { description, properties } = character;
  const { name, gender, height, mass, birth_year } = properties;

  return (
    <div className="container mt-5">
      <div className="row align-items-center mb-4">
        <div className="col-md-5 text-center">
          <img src={charImage} alt={name} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-7">
          <h1 className="text-danger">{name}</h1>
          <p className="lead">{description || "A character from the Star Wars universe."}</p>
        </div>
      </div>

      <hr />
      <div className="row text-center fw-bold text-danger">
        <div className="col">
          Gender<br /><span className="fw-normal">{gender}</span>
        </div>
        <div className="col">
          Birth Year<br /><span className="fw-normal">{birth_year}</span>
        </div>
        <div className="col">
          Height<br /><span className="fw-normal">{height} cm</span>
        </div>
        <div className="col">
          Mass<br /><span className="fw-normal">{mass} kg</span>
        </div>
      </div>
    </div>
  );
};
