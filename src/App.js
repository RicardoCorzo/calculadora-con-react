import './App.css';
import ricardoCorzoLogo from './imagenes/logo-con-circulo-blanco-letra-blancas-sin-fondo.png';
import Boton from './componentes/Boton.js';
import Pantalla from './componentes/Pantalla.js';
import BotonClear from './componentes/BotonClear.js'
import { useState } from 'react';
import {evaluate} from 'mathjs';

function App() {

  const [input, setInput] = useState('');

  const agregarValor = val =>{
    setInput(input + val);
  };

  const calcularResultado = () => {
    if (input) {
      setInput(evaluate(input));
    }
    else{
      alert("Por favor ingrese valores para realizar los cálculos.")
    }
  }

  return (
    <div className='App'>
      <div className='calculadora-logo-contenedor'>
        <img
          src={ricardoCorzoLogo}
          className='calculadora-logo'
          alt='Logo de Ricardo Corzo' />
      </div>
      <div className='contenedor-calculadora'>
        < Pantalla input={input}/>
        <div className='fila'>
          <Boton manejarClic={agregarValor} >1</Boton>
          <Boton manejarClic={agregarValor}>2</Boton>
          <Boton manejarClic={agregarValor}>3</Boton>
          <Boton manejarClic={agregarValor}>+</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic ={agregarValor}>4</Boton>
          <Boton manejarClic ={agregarValor}>5</Boton>
          <Boton manejarClic ={agregarValor}>6</Boton>
          <Boton manejarClic ={agregarValor}>-</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic ={agregarValor}>7</Boton>
          <Boton manejarClic ={agregarValor}>8</Boton>
          <Boton manejarClic ={agregarValor}>9</Boton>
          <Boton manejarClic ={agregarValor}>*</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic ={calcularResultado}>=</Boton>
          <Boton manejarClic ={agregarValor}>0</Boton>
          <Boton manejarClic ={agregarValor}>.</Boton>
          <Boton manejarClic ={agregarValor}>/</Boton>
        </div>
        <div className='fila'>
          <BotonClear manejarClear ={() => setInput('') }>
            Clear
          </BotonClear>
        </div>
      </div>
    </div>
  );
}

export default App;
