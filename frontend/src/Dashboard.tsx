import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export const Dashboard = () => {
  const [misEventos, setMisEventos] = useState<any[]>([]);

  // ESTO SE EJECUTA AL INICIAR: PIDE LOS DATOS AL SERVIDOR
  useEffect(() => {
    cargarEventos();
  }, []);

  const cargarEventos = async () => {
    try {
        // OJO: Aquí usamos TU puerto 5066
        const respuesta = await axios.get('http://localhost:5066/api/eventos'); 
        setMisEventos(respuesta.data);
    } catch (error) {
        console.error("Error conectando al backend:", error);
        alert("Error: No se pudo conectar al servidor. ¿Está encendida la ventana negra?");
    }
  };

  const eliminarEvento = async (id: number) => {
      if(window.confirm('¿Seguro que quieres borrar este evento de la Base de Datos?')) {
          try {
            await axios.delete(`http://localhost:5066/api/eventos/${id}`);
            cargarEventos(); // Recargar la lista automáticamente
          } catch (error) {
            alert("Error al eliminar");
          }
      }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h2 className="text-success fw-bold">Mis Eventos</h2>
            <p className="text-muted">Datos reales desde SQL Server 🗄️</p>
        </div>
        <Link to="/crear-evento" className="btn btn-success fw-bold">+ Nuevo Evento</Link>
      </div>

      <div className="row">
        {misEventos.length === 0 ? (
            <div className="col-12 text-center text-muted mt-4">
                <h4>No hay eventos todavía... ¡Crea el primero!</h4>
            </div>
        ) : (
            misEventos.map((evento) => (
            <div className="col-md-4 mb-4" key={evento.idEvento}>
                <div className="card shadow-sm h-100 border-0">
                <div className="card-body">
                    <h5 className="card-title fw-bold text-success">{evento.titulo}</h5>
                    <h6 className="card-subtitle mb-3 text-muted">📅 {new Date(evento.fecha).toLocaleDateString()}</h6>
                    <p className="card-text">📍 {evento.lugar || 'Sin ubicación'}</p>
                    
                    <div className="d-flex justify-content-between mt-4">
                        <button onClick={() => eliminarEvento(evento.idEvento)} className="btn btn-outline-danger btn-sm">Eliminar</button>
                        <Link to={`/evento/${evento.idEvento}`} className="btn btn-success btn-sm">Gestionar</Link>
                    </div>
                </div>
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );
}