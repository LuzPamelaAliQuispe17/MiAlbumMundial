import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./Components/Home/Home";
import NarBar from "./Components/NarBar/NarBar"; 
import Header from "./Components/Header/Header";
import Coleccion from "./Components/Coleccion/Coleccion";
import Equipos from "./Components/Equipos/Equipos";
import DetallesEquipo from "./Components/Equipos/DetallesEquipo/DetallesEquipo";

function App() {

  const [figuritas, setFiguritas] = useState([
    { id: 1, nombre: "L. Messi", seleccion: "Argentina", obtenida: true, favorita: true, imagen: "https://i.pinimg.com/736x/78/0c/49/780c4985575aa6ac5834b64825673544.jpg" },
    { id: 2, nombre: "C. Ronaldo", seleccion: "Portugal", obtenida: true, favorita: false, imagen: "https://i.pinimg.com/736x/79/d6/08/79d6089fd23ea4de25f3d3b075a81601.jpg" },
    { id: 3, nombre: "K. Mbappé", seleccion: "Francia", obtenida: true, favorita: true, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlxwsCWY0NaRrx_Q9edTV1YrVH9djreYqrxg&s" },
    { id: 4, nombre: "Neymar Jr", seleccion: "Brasil", obtenida: true, favorita: false, imagen: "https://i.pinimg.com/736x/f6/5b/38/f65b38424e3d598ec5008442c4c3fcac.jpg" },
    { id: 5, nombre: "R. Lewandowski", seleccion: "Polonia", obtenida: true, favorita: true, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMl_dTfZib_lGuFFXEMtr9RrBtWGaIet1TcQ&s" },
    { id: 6, nombre: "E. Haaland", seleccion: "Noruega", obtenida: false, favorita: false, imagen: "https://i.pinimg.com/736x/ba/f6/f5/baf6f55012a16210e067519e5063741d.jpg" },
    { id: 7, nombre: "L. Modric", seleccion: "Croacia", obtenida: false, favorita: true, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZehPvg1OcJbjKhp6sXi20XgZ88-ONFIlbuQ&s" },
    { id: 8, nombre: "V. van Dijk", seleccion: "Países Bajos", obtenida: false, favorita: false, imagen: "https://i.pinimg.com/1200x/77/58/0c/77580c822cdbf938b9e30b4e79b78632.jpg" },
    { id: 9, nombre: "M. Salah", seleccion: "Egipto", obtenida: false, favorita: true, imagen: "https://i.pinimg.com/1200x/86/62/df/8662df0da2cc85534906eec82f2a26a4.jpg" }
  ]);

  const configuracionEquipos = [
    { nombre: "Argentina", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_Argentina.svg/330px-Flag_of_Argentina.svg.png" },
    { nombre: "Portugal", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Portugal.svg/1280px-Flag_of_Portugal.svg.png" },
    { nombre: "Francia", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_France.svg/330px-Flag_of_France.svg.png" },
    { nombre: "Brasil", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg" },
    { nombre: "Polonia", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg" },
    { nombre: "Noruega", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Flag_of_Norway.svg/1280px-Flag_of_Norway.svg.png" },
    { nombre: "Croacia", total: 20, bandera: "https://media.istockphoto.com/id/2230087150/es/vector/ilustrador-de-la-bandera-de-croacia-nacional.jpg?s=612x612&w=0&k=20&c=JIcws3ZBLf6TBz2yEGpCN4B_hQm1qDc8jnr0rWuL09o=" },
    { nombre: "Países Bajos", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Flag_of_the_Netherlands.svg/330px-Flag_of_the_Netherlands.svg.png" },
    { nombre: "Egipto", total: 20, bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Flag_of_Egypt.svg/330px-Flag_of_Egypt.svg.png" }
  ];

  const toggleObtenida = (id) => {
    setFiguritas(prev => prev.map(f => f.id === id ? { ...f, obtenida: !f.obtenida } : f));
  };

  const toggleFavorita = (id) => {
    setFiguritas(prev => prev.map(f => f.id === id ? { ...f, favorita: !f.favorita } : f));
  };

  const agregarFigurita = (nuevaFigura) => {
    setFiguritas([...figuritas, { 
      id: figuritas.length + 1, 
      ...nuevaFigura, 
      obtenida: false, 
      favorita: false 
    }]);
  };

  const estadisticas = {
    obtenidas: figuritas.filter(f => f.obtenida).length,
    faltantes: figuritas.length - figuritas.filter(f => f.obtenida).length,
    equiposActuales: 2,
    favoritas: figuritas.filter(f => f.favorita).length
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <NarBar /> 
        <Routes>
          <Route path="/" element={<Home datos={estadisticas} />} />
          <Route path="/Coleccion" element={
            <Coleccion 
              figuritas={figuritas} 
              onToggleObtenida={toggleObtenida} 
              onToggleFavorita={toggleFavorita} 
              onAgregar={agregarFigurita}
            />
          } />
          <Route path="/Equipos" element={
            <Equipos 
              figuritas={figuritas} 
              configuracionEquipos={configuracionEquipos} 
            />
          } />
          <Route path="/equipo/:nombre" element={
            <DetallesEquipo 
              figuritas={figuritas} 
              configuracionEquipos={configuracionEquipos} 
            />
          } />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;