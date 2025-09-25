// CHARACTERS
export const getRandomCharacterImage = () => {
  const images = [
    "/src/assets/fallbacks/img/Character/character1.jpg",
    "/src/assets/fallbacks/img/Character/character2.png",
    "/src/assets/fallbacks/img/Character/character3.png",
  ];
  return images[Math.floor(Math.random() * images.length)];
};

// PLANETS
export const getRandomPlanetImage = () => {
  const images = [
    "/src/assets/fallbacks/img/Planets/planeta1.jpg",
    "/src/assets/fallbacks/img/Planets/planeta2.jpg",
    "/src/assets/fallbacks/img/Planets/planeta3.jpg",
  ];
  return images[Math.floor(Math.random() * images.length)];
};

// VEHICLES (Naves)
export const getRandomVehicleImage = () => {
  const images = [
    "/src/assets/fallbacks/img/Naves/nave1.png",
    "/src/assets/fallbacks/img/Naves/nave2.jpg",
    "/src/assets/fallbacks/img/Naves/nave3.png",
  ];
  return images[Math.floor(Math.random() * images.length)];
};
