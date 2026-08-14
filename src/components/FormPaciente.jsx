import { useState } from "react";

export default function FormPaciente({ setPaciente }) {
  const [nombreMascota, setNombreMascota] = useState("");
  const [especie, setEspecie] = useState("Perro");
  const [dueno, setDueno] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validamos que no envíe campos vacíos
    if (!nombreMascota.trim() || !dueno.trim()) {
      alert("Por favor completa todos los campos del paciente.");
      return;
    }

    // Actualizamos el estado del paciente en el componente padre (App)
    setPaciente({
      nombreMascota,
      especie,
      dueno,
    });

    console.log("Mascota registrada correctamente");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <h2>📋 Datos del Paciente</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Nombre de la Mascota: </label>
        <input
          type="text"
          value={nombreMascota}
          onChange={(e) => setNombreMascota(e.target.value)}
          placeholder="Ej: Firulais"
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Especie: </label>
        <select value={especie} onChange={(e) => setEspecie(e.target.value)}>
          <option value="Perro">Perro</option>
          <option value="Gato">Gato</option>
          <option value="Ave">Ave</option>
          <option value="Otro">Otro</option>
        </select>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Nombre del Dueño: </label>
        <input
          type="text"
          value={dueno}
          onChange={(e) => setDueno(e.target.value)}
          placeholder="Ej: Carlos Mendoza"
        />
      </div>

      <button type="submit">Guardar Paciente</button>
    </form>
  );
}
