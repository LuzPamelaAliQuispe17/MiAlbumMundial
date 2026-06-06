import React from "react";
import { NavLink } from "react-router-dom";
import "./NarBar.css";

function NarBar() {
  return (
    <nav className="contenedor">
      <div className="boton">
        <NavLink className="btn" to="/" end>Inicio</NavLink>
        <NavLink className="btn" to="/Coleccion">Mi Colección</NavLink>
        <NavLink className="btn" to="/Equipos">Equipos</NavLink>
      </div>
    </nav>
  );
}

export default NarBar;

