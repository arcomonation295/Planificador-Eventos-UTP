import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export const CrearEvento = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ titulo: '', fecha: '', lugar: '', descripcion: '' });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
        console.log("Enviando datos al servidor..."); // Esto saldrá en la consola del navegador (F12)
        
        // ENVÍA AL PUERTO 5066 (El que te salió en la pantalla negra)
        await axios.post('http://localhost:5066/api/eventos', {
            ...formData,
            idUsuario: 1 
        });
        
        alert('¡Evento guardado en la Base de Datos!');
        navigate('/dashboard'); 
    } catch (error: any) {
        console.error(error);
        // ESTO TE MOSTRARÁ EL MENSAJE REAL DEL SERVIDOR
        if (error.response && error.response.data) {
            alert(`Error del Servidor: ${JSON.stringify(error.response.data)}`);
        } else {
            alert('Error al conectar. Verifica la pantalla negra.');
        }
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow border-0">
            <div className="card-header bg-success text-white">
              <h3 className="mb-0 fw-bold">Nuevo Evento Real</h3>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Título del Evento</label>
                  <input type="text" className="form-control" name="titulo" onChange={handleChange} required placeholder="Ej: Graduación" />
                </div>
                
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Fecha</label>
                        <input type="date" className="form-control" name="fecha" onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Lugar</label>
                        <input type="text" className="form-control" name="lugar" onChange={handleChange} placeholder="Ej: Auditorio UTP" />
                    </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold">Descripción</label>
                  <textarea className="form-control" rows={3} name="descripcion" onChange={handleChange}></textarea>
                </div>

                <div className="d-flex justify-content-between">
                    <Link to="/dashboard" className="btn btn-secondary">Cancelar</Link>
                    <button type="submit" className="btn btn-success fw-bold px-4">Guardar en BD</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}