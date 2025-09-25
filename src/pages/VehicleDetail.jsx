import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRandomVehicleImage } from "../utils/getRandomImage.js";

export const VehicleDetail = () => {
  const { uid } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [vehicleImage] = useState(getRandomVehicleImage());

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/vehicles/${uid}`)
      .then((res) => res.json())
      .then((data) => setVehicle(data.result))
      .catch((err) => console.error(err));
  }, [uid]);

  if (!vehicle) return <div className="text-center mt-5">Loading...</div>;

  const { description, properties } = vehicle;
  const { name, model, vehicle_class, manufacturer, crew, passengers, max_atmosphering_speed } = properties;

  return (
    <div className="container mt-5">
      <div className="row align-items-center mb-4">
        <div className="col-md-5 text-center">
          <img src={vehicleImage} alt={name} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-7">
          <h1 className="text-primary">{name}</h1>
          <p className="lead">{description || "A vehicle from the Star Wars saga."}</p>
        </div>
      </div>

      <hr />
      <div className="row text-center fw-bold text-primary">
        <div className="col">Model<br /><span className="fw-normal">{model}</span></div>
        <div className="col">Class<br /><span className="fw-normal">{vehicle_class}</span></div>
        <div className="col">Manufacturer<br /><span className="fw-normal">{manufacturer}</span></div>
        <div className="col">Crew<br /><span className="fw-normal">{crew}</span></div>
        <div className="col">Passengers<br /><span className="fw-normal">{passengers}</span></div>
        <div className="col">Max Speed<br /><span className="fw-normal">{max_atmosphering_speed}</span></div>
      </div>
    </div>
  );
};

