import React from 'react';
import './Home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClone, faTrophy, faStar } from '@fortawesome/free-solid-svg-icons';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home({ datos }) {
  const totalReal = datos.faltantes + datos.obtenidas;

  return (
    <div className="home container-fluid p-4">
      <div className="row g-4">
        
        <div className="col-12 col-md-6 col-lg-3">
          <div className="caja-figuritas">
            <p className="titulo-seccion">Figuritas Obtenidas:</p>
            <div className="bloque-centrado">
              <div className="contenedor-torta">
                <CircularProgressbar 
                  value={(datos.obtenidas / totalReal) * 100} 
                  text={`${datos.obtenidas}`} 
                  styles={buildStyles({ 
                    pathColor: '#2ecc71', 
                    textSize: '38px', 
                    textColor: '#2d3748', 
                    trailColor: '#e2e8f0',
                    fontWeight: '700' 
                  })} 
                />
              </div>
              <div className="grupo-total">
                <span className="TotalDeFiguritas">/{totalReal}</span>
                <FontAwesomeIcon icon={faClone} className="icono-cartas" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="caja-faltantes">
            <p className="titulo-seccion">Figuritas Faltantes</p>
            <div className="bloque-estilo-faltantes">
              <h2 className="numero-faltantes">{datos.faltantes}</h2>
              <FontAwesomeIcon icon={faClone} className="icono-cartas-faltantes" />
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="caja-equipos">
            <p className="titulo-seccion">Equipos Completados</p>
            <div className="contenido-equipos">
              <div className="texto-equipos">
                <span className="actual">{datos.equiposActuales}</span>
                <span className="total-equipos">/48</span>
              </div>
              <FontAwesomeIcon icon={faTrophy} className="icono-trofeo-dorado" />
            </div>
            <div className="contenedor-barra">
              <div className="barra-progreso" style={{ width: `${(datos.equiposActuales / 48) * 100}%` }}></div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="caja-favoritas">
            <p className="titulo-seccion">Favoritos</p>
            <div className="contenido-favoritas">
              <h2 className="numero-favoritas">{datos.favoritas}</h2>
              <FontAwesomeIcon icon={faStar} className="icono-estrella-grande" />
            </div>
            <div className="fila-estrellas">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="estrella-pequena" />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;