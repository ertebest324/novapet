import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // 1. Catálogo de servicios disponibles
  const [servicios, setServicios] = useState([
    { id: 1, nombre: "Consulta General", precio: 30, categoria: "Médico" },
    {
      id: 2,
      nombre: "Vacunación Antirrábica",
      precio: 20,
      categoria: "Médico",
    },
    { id: 3, nombre: "Peluquería Canina", precio: 35, categoria: "Estética" },
  ]);

  // 2. Servicios seleccionados para la cita actual
  const [carrito, setCarrito] = useState([]);

  // 3. Datos del paciente
  const [paciente, setPaciente] = useState({
    nombreMascota: "",
    especie: "Perro",
    dueno: "",
  });
  
  return <></>;
}

export default App;
