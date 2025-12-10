import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Importamos pantallas
import { Login } from './Login'; // <--- NUEVO
import { Home } from './Home';
import { CrearEvento } from './CrearEvento';
import { Dashboard } from './Dashboard';
import { DetalleEvento } from './DetalleEvento';
import { Registro } from './Registro';
// Componente para esconder la barra de navegación en el Login
const Layout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    // Si estamos en login, no mostramos el menú
    const esLogin = location.pathname === '/login';
    const usuario = localStorage.getItem('usuario') || 'Invitado';

    return (
        <div className="App d-flex flex-column min-vh-100">
            {!esLogin && (
                <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
                    <div className="container">
                        <Link className="navbar-brand fw-bold fs-3" to="/dashboard">Event Planner 🎈</Link>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                            <ul className="navbar-nav align-items-center">
                                <li className="nav-item"><Link className="nav-link" to="/dashboard">Mis Eventos</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/crear-evento">Crear</Link></li>
                                {/* Perfil de Usuario Falso */}
                                <li className="nav-item ms-3">
                                    <div className="d-flex align-items-center bg-white text-success px-3 py-1 rounded-pill fw-bold small shadow-sm">
                                        <span className="me-2">👤 {usuario}</span>
                                        <Link to="/login" className="text-danger text-decoration-none small" onClick={() => localStorage.clear()}>(Salir)</Link>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            )}
            <div className="flex-grow-1">
                {children}
            </div>
             {/* FOOTER */}
             {!esLogin && (
                <footer className="bg-dark text-white text-center py-4 mt-auto">
                    <div className="container">
                        <p className="mb-0">© 2025 Event Planner | UTP</p>
                    </div>
                </footer>
             )}
        </div>
    );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
            {/* Ahora la ruta principal "/" redirige al Login primero */}
            <Route path="/registro" element={<Registro />} />
            <Route path="/" element={<Login />} /> 
            <Route path="/login" element={<Login />} />
            <Route path="/inicio" element={<Home />} />
            <Route path="/crear-evento" element={<CrearEvento />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/evento/:id" element={<DetalleEvento />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;