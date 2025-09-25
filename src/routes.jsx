// Import necessary components and functions from react-router-dom.
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

// Pages
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Demo } from "./pages/Demo";
import { CharacterDetail } from "./pages/CharacterDetail";
import { PlanetDetail } from "./pages/PlanetDetail";
import { VehicleDetail } from "./pages/VehicleDetail";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Characters */}
      <Route path="/character/:uid" element={<CharacterDetail />} />

      {/* Planets */}
      <Route path="/planet/:uid" element={<PlanetDetail />} />

      {/* Vehicles */}
      <Route path="/vehicle/:uid" element={<VehicleDetail />} />

      {/* Demo */}
      <Route path="/demo" element={<Demo />} />

    </Route>
  )
);
