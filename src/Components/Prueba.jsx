function Prueba() {
  return (
    // He añadido el estilo al div padre para que veas el bloque
    <div style={{ 
      width: '100%', 
      height: '100px', 
      backgroundColor: 'red',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center' 
    }}>
      <h1 style={{ color: 'white', margin: 0 }}>ESTA ES UNA PRUEBA DE ANCHO TOTAL</h1>
    </div>
  );
}

export default Prueba;