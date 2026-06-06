import React from 'react';
import { Link } from 'react-router-dom';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './Equipos.css';

function Equipos({ figuritas, configuracionEquipos }) {
  return (
    <div className="home container-fluid p-4 fondo2">
      <div className="row g-4">
        {configuracionEquipos.map((equipo) => {
          const enEquipo = figuritas.filter(f => f.seleccion === equipo.nombre);
          const obtenidas = enEquipo.filter(f => f.obtenida).length;
          const total = equipo.total || 20;
          const porcentaje = Math.round((obtenidas / total) * 100) || 0;

          return (
            <div key={equipo.nombre} className="col-12 col-md-6 col-lg-3">
              <Link to={`/equipo/${equipo.nombre}`} className="tarjeta-link">
                <div className="caja-equipos">
                  <div className="header-equipos">
                    <p className="titulo-seccion">{equipo.nombre}</p>
                    {equipo.bandera && (
                      <img src={equipo.bandera} alt={`Bandera ${equipo.nombre}`} className="icono-bandera-pequeno" />
                    )}
                  </div>
                  <div className="bloque-centrado">
                    <div className="contenedor-torta">
                      <CircularProgressbar 
                        value={porcentaje} 
                        text={`${porcentaje}%`} 
                        styles={buildStyles({ 
                          pathColor: '#2ecc71', 
                          textColor: '#2d3748', 
                          trailColor: '#e2e8f0',
                          textSize: '24px'
                        })} 
                      />
                    </div>
                    <div className="grupo-total">
                      <span className="TotalDeFiguritas">{obtenidas}/{total}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Equipos;