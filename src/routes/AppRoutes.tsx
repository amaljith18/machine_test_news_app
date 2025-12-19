import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Sports from "../pages/Sports/Sports";
import Bussiness from "../pages/Bussiness/Bussiness";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/sports" element={<Sports />} />
      <Route path="/business" element={<Bussiness />} />
    </Routes>
  );
};

export default AppRoutes;
