import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

export const Login = () => {
  const navigate = useNavigate();
  const [credenciales, setCredenciales] = useState({ email: '', password: '' });

  const handleChange = (e: any) => {
      setCredenciales({...credenciales, [e.target.name]: e.target.value});
  };
  
  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
        // Consultamos al Backend Real
        const res = await axios.post('http://localhost:5066/api/usuarios/login', {
            email: credenciales.email,
            password: credenciales.password
        });

        // Si llegamos aquí, el usuario existe
        const usuario = res.data;
        
        // Guardamos Nombre e ID real en el navegador
        localStorage.setItem('usuario', usuario.nombre);
        localStorage.setItem('idUsuario', usuario.idUsuario);

        Swal.fire({
            icon: 'success',
            title: `¡Bienvenido, ${usuario.nombre}!`,
            showConfirmButton: false,
            timer: 1500
        }).then(() => {
            navigate('/dashboard');
            window.location.reload(); // Para actualizar la barra de navegación
        });

    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Acceso Denegado',
            text: 'Correo o contraseña incorrectos.'
        });
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg border-0 p-4" style={{maxWidth: '400px', width: '100%'}}>
        <div className="card-body text-center">
            <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: '80px', height: '80px', fontSize: '2rem'}}>🎈</div>
            <h3 className="card-title fw-bold mb-3 text-success">Event Planner</h3>
            <p className="text-muted mb-4">Ingresa con tu cuenta</p>
            
            <form onSubmit={handleLogin}>
                <div className="form-floating mb-3">
                    <input type="email" name="email" className="form-control" id="emailInput" placeholder="Correo" required onChange={handleChange} />
                    <label htmlFor="emailInput">Correo Electrónico</label>
                </div>
                <div className="form-floating mb-4">
                    <input type="password" name="password" className="form-control" id="passInput" placeholder="Contraseña" required onChange={handleChange} />
                    <label htmlFor="passInput">Contraseña</label>
                </div>
                <button type="submit" className="btn btn-success w-100 py-2 fw-bold btn-lg">Ingresar</button>
            </form>
            <div className="mt-3 text-muted small">
                Usuario de prueba: <b>marco@utp.edu.pe</b> / <b>123456</b>
            </div>
        </div>
      </div>
    </div>
  );
}