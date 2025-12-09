import React from 'react';
import { Link } from 'react-router-dom'; // Importamos Link para navegar

export const Home = () => {
  return (
    <div>
      {/* SECCIÓN PRINCIPAL (HERO) */}
      <header className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Organiza tu evento sin estrés</h1>
          <p className="lead">Centraliza tus invitaciones, tareas, gastos y recuerdos en una sola plataforma.</p>
          {/* EL BOTÓN AHORA USA LINK PARA IR A OTRA PAGINA */}
          <Link to="/crear-evento" className="btn btn-light btn-lg mt-3 fw-bold text-success">
            Crear Evento
          </Link>
        </div>
      </header>

      {/* SECCIÓN DE FUNCIONES */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 text-success">Nuestras Funciones Destacadas</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <div className="fs-1 mb-3">📧</div>
                  <h5 className="card-title fw-bold">Invitaciones Digitales</h5>
                  <p className="card-text">Crea y envía invitaciones con seguimiento en tiempo real.</p>
                </div>
              </div>
            </div>
             <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <div className="fs-1 mb-3">✅</div>
                  <h5 className="card-title fw-bold">Gestión de Tareas</h5>
                  <p className="card-text">Asigna responsabilidades y coordina quién trae qué.</p>
                </div>
              </div>
            </div>
             <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <div className="fs-1 mb-3">💰</div>
                  <h5 className="card-title fw-bold">División de Gastos</h5>
                  <p className="card-text">Lleva el control de los pagos fácilmente.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}