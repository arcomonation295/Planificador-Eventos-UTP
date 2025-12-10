import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

export const Registro = () => {
  const navigate = useNavigate();
  const [datos, setDatos] = useState({ nombre: '', email: '', password: '' });

  const handleChange = (e: any) => setDatos({...datos, [e.target.name]: e.target.value});
  
  const handleRegistro = async (e: any) => {
    e.preventDefault();
    try {
        await axios.post('http://localhost:5066/api/usuarios/registro', datos);
        
        Swal.fire({
            icon: 'success',
            title: '¡Cuenta Creada!',
            text: 'Ahora puedes iniciar sesión.',
            confirmButtonColor: '#198754'
        }).then(() => navigate('/login'));

    } catch (error: any) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.response?.data || 'No se pudo registrar.'
        });
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg border-0 p-4" style={{maxWidth: '400px', width: '100%'}}>
        <div className="card-body text-center">
            <h3 className="card-title fw-bold mb-3 text-success">Crear Cuenta</h3>
            <form onSubmit={handleRegistro}>
                <div className="form-floating mb-3">
                    <input type="text" name="nombre" className="form-control" placeholder="Nombre" required onChange={handleChange} />
                    <label>Nombre Completo</label>
                </div>
                <div className="form-floating mb-3">
                    <input type="email" name="email" className="form-control" placeholder="Correo" required onChange={handleChange} />
                    <label>Correo Electrónico</label>
                </div>
                <div className="form-floating mb-4">
                    <input type="password" name="password" className="form-control" placeholder="Contraseña" required onChange={handleChange} />
                    <label>Contraseña</label>
                </div>
                <button type="submit" className="btn btn-success w-100 py-2 fw-bold">Registrarse</button>
            </form>
            <div className="mt-3">
                <small>¿Ya tienes cuenta? <Link to="/login" className="text-success fw-bold">Inicia Sesión</Link></small>
            </div>
        </div>
      </div>
    </div>
  );
}