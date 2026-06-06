import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Coleccion.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

function Coleccion({ figuritas, onToggleObtenida, onToggleFavorita, onAgregar }) {
  const [nuevo, setNuevo] = useState({ nombre: '', seleccion: '', imagen: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAgregar(nuevo);
    setNuevo({ nombre: '', seleccion: '', imagen: '' });
  };

  return (
    <div className="container-fluid p-4 fondo">
      
      <form onSubmit={handleSubmit} className="mb-4 p-4 bg-white shadow-sm rounded">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-md-4">
            <input placeholder="Nombre del jugador" className="form-control" value={nuevo.nombre} 
              onChange={e => setNuevo({...nuevo, nombre: e.target.value})} required />
          </div>
          <div className="col-12 col-md-3">
            <input placeholder="Selección" className="form-control" value={nuevo.seleccion} 
              onChange={e => setNuevo({...nuevo, seleccion: e.target.value})} required />
          </div>
          <div className="col-12 col-md-3">
            <input placeholder="URL de la imagen" className="form-control" value={nuevo.imagen} 
              onChange={e => setNuevo({...nuevo, imagen: e.target.value})} required />
          </div>
          <div className="col-12 col-md-2">
            <button 
              type="submit" 
              className="btn w-100" 
              style={{ backgroundColor: '#3427cb', color: 'white' }}
            >
              Agregar
            </button>
          </div>
        </div>
      </form>

      <div className="row g-4 justify-content-center">
        {figuritas.map((figura) => (
          <div key={figura.id} className="col-12 col-md-6 col-lg-6 col-xl-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <img src={figura.imagen} alt={figura.nombre} className="img-jugador" />
                
                <div className="text-container">
                  <h6 className="mb-0 fw-bold text-truncate">{figura.nombre}</h6>
                  <p className="small text-muted mb-2 text-truncate">{figura.seleccion} - #{figura.id}</p>
                  
                  <button 
                    onClick={() => onToggleObtenida(figura.id)}
                    className={`btn btn-sm w-100 btn-figura ${figura.obtenida ? 'btn-verde' : 'btn-plomo'}`}
                  >
                    {figura.obtenida ? "Obtenida" : "Faltante"}
                  </button>
                </div>

                <div className="ms-auto">
                  <FontAwesomeIcon 
                    icon={faStar} 
                    className={`fs-4 ${figura.favorita ? 'estrella-activa' : 'estrella-inactiva'}`}
                    onClick={() => onToggleFavorita(figura.id)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Coleccion;