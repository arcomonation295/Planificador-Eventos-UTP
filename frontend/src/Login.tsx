import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  
  const handleLogin = (e: any) => {
    e.preventDefault();
    // Simulamos que verificamos usuario y contraseña
    if(email) {
        // Guardamos el nombre "falso" en el navegador para usarlo luego
        localStorage.setItem('usuario', 'Marco Coello');
        // Redirigimos al Dashboard
        navigate('/dashboard');
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg border-0 p-4" style={{maxWidth: '400px', width: '100%'}}>
        <div className="card-body text-center">
            {/* Logo o Icono */}
            <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: '80px', height: '80px', fontSize: '2rem'}}>
                🎈
            </div>
            <h3 className="card-title fw-bold mb-3 text-success">Event Planner</h3>
            <p className="text-muted mb-4">Ingresa para gestionar tus eventos</p>
            
            <form onSubmit={handleLogin}>
                <div className="form-floating mb-3">
                    <input 
                        type="email" 
                        className="form-control" 
                        id="floatingInput" 
                        placeholder="name@example.com" 
                        required 
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="floatingInput">Correo Electrónico</label>
                </div>
                <div className="form-floating mb-4">
                    <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                    <label htmlFor="floatingPassword">Contraseña</label>
                </div>
                <button type="submit" className="btn btn-success w-100 py-2 fw-bold btn-lg">Ingresar</button>
            </form>
            
            <div className="mt-4">
                <small className="text-muted">¿No tienes cuenta? <a href="#" className="text-success fw-bold">Regístrate</a></small>
            </div>
        </div>
      </div>
    </div>
  );
}