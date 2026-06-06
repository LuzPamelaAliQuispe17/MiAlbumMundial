import React from 'react';
import { useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './DetallesEquipo.css';

function DetallesEquipo({ figuritas, configuracionEquipos }) {
  const { nombre } = useParams();
  
  const equipoData = configuracionEquipos.find(e => e.nombre === nombre);
  const jugadoresDelEquipo = figuritas.filter(f => f.seleccion === nombre);
  
  const obtenidas = jugadoresDelEquipo.filter(f => f.obtenida).length;
  const faltantes = jugadoresDelEquipo.length - obtenidas;
  const porcentaje = jugadoresDelEquipo.length > 0 
    ? Math.round((obtenidas / jugadoresDelEquipo.length) * 100) 
    : 0;

  return (
    <div className="container p-4 fondo3">
      <div className="panel-equipo">
        <h1 className="titulo-equipo">
          {equipoData?.bandera && (
            <img src={equipoData.bandera} alt={`Bandera ${nombre}`} className="icono-bandera" />
          )}
          {nombre} 
        </h1>
        <div className="row">
          <div className="col-md-6">
            <p><strong>Obtenidas:</strong> {obtenidas}</p>
            <p><strong>Faltantes:</strong> {faltantes}</p>
            <div className="progress" style={{ height: '20px' }}>
              <div className="progress-bar bg-success" style={{ width: `${porcentaje}%` }}>
                {porcentaje}%
              </div>
            </div>
          </div>
        </div>
      </div>

      <h3>Jugadores</h3>
      <div className="row g-4">
        {jugadoresDelEquipo.map(jugador => (
          <div key={jugador.id} className="col-md-3">
            <div className="tarjeta-jugador shadow-sm text-center">
              <div className="contenedor-imagen">
                <img src={jugador.imagen} alt={jugador.nombre} className="img-figurita" />
              </div>
              <div className="card-body">
                <h6 className="card-title text-truncate">{jugador.nombre}</h6>
              
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DetallesEquipo;