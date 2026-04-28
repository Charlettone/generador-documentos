import { useState } from "react";
import "./App.css";
import jsPDF from "jspdf";

function App() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    edad: "",
    correo: "",
    telefono: "",
    direccion: "",
  });

  const [errores, setErrores] = useState({});
  const [mostrarBotones, setMostrarBotones] = useState(false);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const validarFormulario = () => {
    let nuevosErrores = {};

    if (!formulario.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio";
    }

    if (!formulario.edad) {
      nuevosErrores.edad = "La edad es obligatoria";
    }

    if (!formulario.correo.includes("@")) {
      nuevosErrores.correo = "Correo inválido";
    }

    if (!formulario.telefono.trim()) {
      nuevosErrores.telefono = "El teléfono es obligatorio";
    }

    if (!formulario.direccion.trim()) {
      nuevosErrores.direccion = "La dirección es obligatoria";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  };

  const generarDocumentos = (e) => {
    e.preventDefault();

    if (validarFormulario()) {
      setMostrarBotones(true);
    }
  };

  const descargarCarta = () => {
  const doc = new jsPDF();

  const fecha = new Date().toLocaleDateString();

  doc.setFontSize(22);
  doc.text("CARTA DE PRESENTACIÓN", 55, 20);

  doc.line(20, 25, 190, 25);

  doc.setFontSize(12);

  doc.text(`Fecha: ${fecha}`, 20, 40);

  doc.text("DATOS PERSONALES", 20, 55);

  doc.line(20, 58, 80, 58);

  doc.text(`Nombre: ${formulario.nombre}`, 20, 70);

  doc.text(`Edad: ${formulario.edad} años`, 20, 80);

  doc.text(`Correo electrónico: ${formulario.correo}`, 20, 90);

  doc.text(`Teléfono: ${formulario.telefono}`, 20, 100);

  doc.text(`Dirección: ${formulario.direccion}`, 20, 110);

  doc.text("DECLARACIÓN", 20, 130);

  doc.line(20, 133, 70, 133);

  const texto =
    `${formulario.nombre} declara que la información proporcionada ` +
    `en este documento es correcta y válida para fines personales ` +
    `y administrativos.`;

  doc.text(texto, 20, 145, {
    maxWidth: 170,
  });

  doc.text(
    "Este documento fue generado automáticamente mediante el sistema.",
    20,
    175
  );

  doc.line(60, 230, 150, 230);

  doc.text("Firma del solicitante", 85, 240);

  doc.save("Carta_Presentacion.pdf");
};

  const descargarConstancia = () => {
  const doc = new jsPDF();

  const fecha = new Date().toLocaleDateString();

  doc.setFontSize(22);
  doc.text("CONSTANCIA PERSONAL", 60, 20);

  doc.line(20, 25, 190, 25);

  doc.setFontSize(12);

  doc.text(`Fecha de emisión: ${fecha}`, 20, 40);

  doc.text("INFORMACIÓN DEL TITULAR", 20, 60);

  doc.line(20, 63, 95, 63);

  doc.text(`Nombre completo: ${formulario.nombre}`, 20, 75);

  doc.text(`Edad: ${formulario.edad} años`, 20, 85);

  doc.text(`Dirección actual: ${formulario.direccion}`, 20, 95);

  doc.text("INFORMACIÓN DE CONTACTO", 20, 115);

  doc.line(20, 118, 95, 118);

  doc.text(`Correo electrónico: ${formulario.correo}`, 20, 130);

  doc.text(`Número telefónico: ${formulario.telefono}`, 20, 140);

  doc.text("VALIDACIÓN", 20, 160);

  doc.line(20, 163, 60, 163);

  const validacion =
    `Por medio de la presente se hace constar que la persona ` +
    `${formulario.nombre} proporcionó la información mostrada ` +
    `en este documento para fines de identificación personal.`;

  doc.text(validacion, 20, 175, {
    maxWidth: 170,
  });

  doc.text(
    "Documento generado digitalmente.",
    20,
    210
  );

  doc.line(60, 240, 150, 240);

  doc.text("Sello y firma autorizada", 80, 250);

  doc.save("Constancia_Personal.pdf");
};

  return (
    <div className="container">
      <h1>Generador de Documentos Personales</h1>

<p className="subtitle">
  Sistema de generación automática de documentos PDF
</p>

      <form onSubmit={generarDocumentos}>
        <label>Nombre</label>
        <input
          type="text"
          name="nombre"
          value={formulario.nombre}
          onChange={manejarCambio}
        />
        {errores.nombre && (
          <p className="error">{errores.nombre}</p>
        )}

        <label>Edad</label>
        <input
          type="number"
          name="edad"
          value={formulario.edad}
          onChange={manejarCambio}
        />
        {errores.edad && (
          <p className="error">{errores.edad}</p>
        )}

        <label>Correo</label>
        <input
          type="email"
          name="correo"
          value={formulario.correo}
          onChange={manejarCambio}
        />
        {errores.correo && (
          <p className="error">{errores.correo}</p>
        )}

        <label>Teléfono</label>
        <input
          type="text"
          name="telefono"
          value={formulario.telefono}
          onChange={manejarCambio}
        />
        {errores.telefono && (
          <p className="error">{errores.telefono}</p>
        )}

        <label>Dirección</label>
        <input
          type="text"
          name="direccion"
          value={formulario.direccion}
          onChange={manejarCambio}
        />
        {errores.direccion && (
          <p className="error">{errores.direccion}</p>
        )}

        <button type="submit">
          Validar Información
        </button>
      </form>

      {mostrarBotones && (
        <div className="botones-documentos">
          <h2>Documentos Disponibles</h2>

          <button onClick={descargarCarta}>
            Descargar Carta PDF
          </button>

          <button onClick={descargarConstancia}>
            Descargar Constancia PDF
          </button>
        </div>
      )}

      <div className="about">
        <h2>About</h2>

        <p>
          Esta aplicación fue desarrollada utilizando React.
        </p>

        <p>
          El objetivo del sistema es capturar información
          personal y generar documentos PDF automáticamente.
        </p>

        <p>
          El proyecto incluye validaciones y generación de
          documentos digitales.
        </p>
      </div>
      <div className="footer">
  <p>
    Proyecto desarrollado en React | Generación automática
    de documentos PDF
  </p>
</div>
    </div>
  );
}

export default App;