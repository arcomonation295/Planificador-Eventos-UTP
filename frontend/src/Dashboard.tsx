import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export const Dashboard = () => {
  const [misEventos, setMisEventos] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState(''); // ESTADO PARA EL BUSCADOR

  useEffect(() => { cargarEventos(); }, []);

  const cargarEventos = async () => {
    try {
        const respuesta = await axios.get('http://localhost:5066/api/eventos'); 
        setMisEventos(respuesta.data);
    } catch (error) { console.error(error); }
  };

  const eliminarEvento = async (id: number) => {
      if(window.confirm('¿Eliminar evento?')) {
          await axios.delete(`http://localhost:5066/api/eventos/${id}`);
          cargarEventos();
      }
  };

  // FILTRO MÁGICO
  const eventosFiltrados = misEventos.filter(e => 
      e.titulo.toLowerCase().includes(busqueda.toLowerCase()) || 
      e.lugar.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-success fw-bold">Mis Eventos</h2>
        <Link to="/crear-evento" className="btn btn-success fw-bold">+ Nuevo Evento</Link>
      </div>

      {/* BARRA DE BÚSQUEDA */}
      <div className="input-group mb-4 shadow-sm">
          <span className="input-group-text bg-white border-end-0">🔍</span>
          <input 
            type="text" 
            className="form-control border-start-0" 
            placeholder="Buscar evento por título o lugar..." 
            onChange={(e) => setBusqueda(e.target.value)}
          />
      </div>

      <div className="row">
        {eventosFiltrados.length === 0 ? (
            <div className="col-12 text-center text-muted mt-4">
                <h4>No se encontraron eventos.</h4>
            </div>
        ) : (
            eventosFiltrados.map((evento) => (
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