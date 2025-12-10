import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

export const CrearEvento = () => {
  const navigate = useNavigate();
  // Agregamos 'permitirAlbum' al estado
  const [formData, setFormData] = useState({ 
      titulo: '', fecha: '', lugar: '', descripcion: '', permitirAlbum: false 
  });

  const handleChange = (e: any) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setFormData({...formData, [e.target.name]: value});
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    // Validación de fecha
    if (new Date(formData.fecha) < new Date(new Date().setHours(0,0,0,0))) {
        Swal.fire({ icon: 'warning', title: 'Fecha Inválida', text: 'El evento no puede ser en el pasado.' });
        return;
    }

    try {
        await axios.post('http://localhost:5066/api/eventos', {
            ...formData,
            idUsuario: Number(localStorage.getItem('idUsuario')) || 1
        });
        
        Swal.fire({ icon: 'success', title: '¡Evento Creado!', showConfirmButton: false, timer: 1500 })
            .then(() => navigate('/dashboard'));
            
    } catch (error) {
        console.error(error);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Revisa que el servidor (pantalla negra) esté prendido.' });
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow border-0">
            <div className="card-header bg-success text-white"><h3 className="mb-0 fw-bold">Nuevo Evento</h3></div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Título</label>
                  <input type="text" className="form-control" name="titulo" onChange={handleChange} required placeholder="Ej: Graduación" />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Fecha</label>
                        <input type="date" className="form-control" name="fecha" onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Lugar</label>
                        <input type="text" className="form-control" name="lugar" onChange={handleChange} placeholder="Ej: UTP" />
                    </div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold">Descripción</label>
                  <textarea className="form-control" rows={3} name="descripcion" onChange={handleChange}></textarea>
                </div>

                {/* NUEVO: CHECKBOX ÁLBUM */}
                <div className="form-check form-switch mb-4 p-3 bg-light rounded border">
                    <input className="form-check-input" type="checkbox" id="albumCheck" name="permitirAlbum" onChange={handleChange} />
                    <label className="form-check-label fw-bold" htmlFor="albumCheck">📸 Habilitar Álbum de Fotos Compartido</label>
                    <div className="small text-muted">Si activas esto, tus invitados podrán subir fotos al evento.</div>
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