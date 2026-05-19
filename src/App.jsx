import React from 'react';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* NavBar contiene internamente el CartWidget */}
      <NavBar />

      {/* ItemListContainer recibe la prop "greeting" como string */}
      <ItemListContainer
        greeting="Descubrí nuestra colección de piezas artesanales únicas, seleccionadas para quienes aprecian lo extraordinario en cada detalle."
      />
    </div>
  );
}

export default App;
