import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const DetalleEvento = () => {
  const [activeTab, setActiveTab] = useState('resumen');
  
  // === ESTADOS DE DATOS (DATA) ===
  
  // 1. INVITADOS
  const [invitados, setInvitados] = useState([
    { id: 1, nombre: 'Marco Coello', estado: 'Asistirá' },
    { id: 2, nombre: 'Cristian Aparicio', estado: 'Asistirá' },
    { id: 3, nombre: 'Yeny Flores', estado: 'Quizás' },
  ]);
  const [nuevoInvitado, setNuevoInvitado] = useState(''); // Input para nuevo nombre

  // 2. TAREAS
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Comprar Bebidas', encargado: 'Marco', completada: true },
    { id: 2, texto: 'Traer Hielo', encargado: 'Sin asignar', completada: false },
  ]);
  const [nuevaTarea, setNuevaTarea] = useState({ texto: '', encargado: '' }); // Formulario tarea

  // 3. GASTOS
  const [gastos, setGastos] = useState([
    { id: 1, desc: 'Alquiler de Local', monto: 300, pagador: 'Marco' },
    { id: 2, desc: 'Comida', monto: 150, pagador: 'Yeny' },
  ]);
  const [nuevoGasto, setNuevoGasto] = useState({ desc: '', monto: '', pagador: '' }); // Formulario gasto
  const presupuestoLimite = 1000; // Límite ficticio para la barra de progreso


  // === FUNCIONES (LÓGICA) ===

  // AGREGAR INVITADO
  const agregarInvitado = (e: any) => {
    e.preventDefault();
    if (!nuevoInvitado) return;
    const nuevo = { id: Date.now(), nombre: nuevoInvitado, estado: 'Pendiente' };
    setInvitados([...invitados, nuevo]);
    setNuevoInvitado(''); // Limpiar input
    alert('Invitación enviada (simulado) a ' + nuevoInvitado);
  };

  // AGREGAR TAREA
  const agregarTarea = (e: any) => {
    e.preventDefault();
    if (!nuevaTarea.texto) return;
    const nueva = { 
        id: Date.now(), 
        texto: nuevaTarea.texto, 
        encargado: nuevaTarea.encargado || 'Sin asignar', 
        completada: false 
    };
    setTareas([...tareas, nueva]);
    setNuevaTarea({ texto: '', encargado: '' });
  };

  // AGREGAR GASTO
  const agregarGasto = (e: any) => {
    e.preventDefault();
    if (!nuevoGasto.desc || !nuevoGasto.monto) return;
    const nuevo = {
        id: Date.now(),
        desc: nuevoGasto.desc,
        monto: parseFloat(nuevoGasto.monto),
        pagador: nuevoGasto.pagador || 'Anónimo'
    };
    setGastos([...gastos, nuevo]);
    setNuevoGasto({ desc: '', monto: '', pagador: '' });
  };

  // ELIMINAR Y MARCAR
  const eliminarInvitado = (id: number) => {
    if(window.confirm('¿Eliminar de la lista?')) setInvitados(invitados.filter(i => i.id !== id));
  };
  const toggleTarea = (id: number) => {
    setTareas(tareas.map(t => t.id === id ? { ...t, completada: !t.completada } : t));
  };

  // CÁLCULOS
  const totalGastos = gastos.reduce((sum, item) => sum + item.monto, 0);
  const porcentajePresupuesto = Math.min(100, Math.round((totalGastos / presupuestoLimite) * 100));
  const tareasCompletadas = tareas.filter(t => t.completada).length;
  const progresoGeneral = tareas.length > 0 ? Math.round((tareasCompletadas / tareas.length) * 100) : 0;

  return (
    <div className="container mt-4 mb-5">
      {/* HEADER DEL EVENTO */}
      <div className="bg-success text-white p-4 rounded mb-4 shadow position-relative">
        <div className="d-flex justify-content-between align-items-center">
            <div>
                <h1 className="fw-bold">🎉 Cumpleaños de Marco</h1>
                <p className="mb-0 fs-5">📅 20 Nov 2025 | 📍 Casa de Playa</p>
            </div>
            <Link to="/dashboard" className="btn btn-light text-success fw-bold">Volver</Link>
        </div>
        <div className="mt-3">
            <small>Estado del Presupuesto (Límite: S/. {presupuestoLimite})</small>
            <div className="progress" style={{height: '10px'}}>
                <div className={`progress-bar ${porcentajePresupuesto > 90 ? 'bg-danger' : 'bg-warning'}`} style={{width: `${porcentajePresupuesto}%`}}></div>
            </div>
        </div>
      </div>

      {/* PESTAÑAS */}
      <ul className="nav nav-tabs nav-justified mb-4 shadow-sm rounded">
        {['resumen', 'invitados', 'tareas', 'gastos'].map(tab => (
            <li className="nav-item" key={tab}>
                <button 
                    className={`nav-link py-3 fw-bold ${activeTab === tab ? 'active text-success bg-white' : 'text-secondary bg-light'}`} 
                    onClick={() => setActiveTab(tab)}
                >
                    {tab.toUpperCase()}
                </button>
            </li>
        ))}
      </ul>

      <div className="tab-content">
        
        {/* === VISTA RESUMEN === */}
        {activeTab === 'resumen' && (
            <div className="row g-4">
                <div className="col-md-12 text-center">
                    <h2 className="mb-4">Estado General</h2>
                    <div className="row">
                        <div className="col-4">
                            <div className="display-4 fw-bold text-success">{invitados.length}</div>
                            <p>Invitados</p>
                        </div>
                        <div className="col-4">
                            <div className="display-4 fw-bold text-primary">{progresoGeneral}%</div>
                            <p>Organización Lista</p>
                        </div>
                        <div className="col-4">
                            <div className="display-4 fw-bold text-danger">S/. {totalGastos}</div>
                            <p>Gastado</p>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* === VISTA INVITADOS (CON FORMULARIO) === */}
        {activeTab === 'invitados' && (
            <div className="row">
                <div className="col-md-8">
                    <div className="card shadow border-0 mb-3">
                        <div className="card-header bg-white fw-bold text-success">Lista de Invitados</div>
                        <ul className="list-group list-group-flush">
                            {invitados.map(inv => (
                                <li key={inv.id} className="list-group-item d-flex justify-content-between align-items-center">
                                    <span>👤 {inv.nombre}</span>
                                    <div>
                                        <span className={`badge me-2 ${inv.estado === 'Asistirá' ? 'bg-success' : 'bg-secondary'}`}>{inv.estado}</span>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => eliminarInvitado(inv.id)}>X</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow border-0 bg-light">
                        <div className="card-body">
                            <h5 className="card-title text-success fw-bold">Invitar Persona</h5>
                            <form onSubmit={agregarInvitado}>
                                <input 
                                    type="text" 
                                    className="form-control mb-2" 
                                    placeholder="Nombre del amigo..." 
                                    value={nuevoInvitado}
                                    onChange={e => setNuevoInvitado(e.target.value)}
                                    required
                                />
                                <button className="btn btn-success w-100">Enviar Invitación</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* === VISTA TAREAS (CON FORMULARIO) === */}
        {activeTab === 'tareas' && (
             <div className="row">
                <div className="col-md-8">
                    <div className="card shadow border-0 mb-3">
                        <div className="card-header bg-white fw-bold text-success">Lista de Tareas</div>
                        <div className="list-group list-group-flush">
                            {tareas.map(tarea => (
                                <label key={tarea.id} className={`list-group-item d-flex gap-3 cursor-pointer ${tarea.completada ? 'bg-light' : ''}`}>
                                    <input className="form-check-input flex-shrink-0" type="checkbox" checked={tarea.completada} onChange={() => toggleTarea(tarea.id)} />
                                    <span className="w-100 d-flex justify-content-between">
                                        <span className={tarea.completada ? 'text-decoration-line-through text-muted' : ''}>{tarea.texto}</span>
                                        <small className="badge bg-light text-dark border">Encargado: {tarea.encargado}</small>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                     <div className="card shadow border-0 bg-light">
                        <div className="card-body">
                            <h5 className="card-title text-success fw-bold">+ Nueva Tarea</h5>
                            <form onSubmit={agregarTarea}>
                                <input 
                                    type="text" className="form-control mb-2" placeholder="Descripción..." 
                                    value={nuevaTarea.texto} onChange={e => setNuevaTarea({...nuevaTarea, texto: e.target.value})} required
                                />
                                <input 
                                    type="text" className="form-control mb-2" placeholder="Responsable (Opcional)" 
                                    value={nuevaTarea.encargado} onChange={e => setNuevaTarea({...nuevaTarea, encargado: e.target.value})} 
                                />
                                <button className="btn btn-success w-100">Agregar Tarea</button>
                            </form>
                        </div>
                    </div>
                </div>
             </div>
        )}
        
         {/* === VISTA GASTOS (CON FORMULARIO) === */}
         {activeTab === 'gastos' && (
             <div className="row">
                <div className="col-md-8">
                     <div className="card shadow border-0 mb-3">
                        <table className="table mb-0">
                            <thead className="table-light"><tr><th>Gasto</th><th>Pagó</th><th className="text-end">Monto</th></tr></thead>
                            <tbody>
                                {gastos.map(g => (
                                    <tr key={g.id}><td>{g.desc}</td><td>{g.pagador}</td><td className="text-end">S/. {g.monto.toFixed(2)}</td></tr>
                                ))}
                            </tbody>
                            <tfoot className="table-success fw-bold">
                                <tr><td colSpan={2}>TOTAL</td><td className="text-end">S/. {totalGastos.toFixed(2)}</td></tr>
                            </tfoot>
                        </table>
                     </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow border-0 bg-light">
                        <div className="card-body">
                            <h5 className="card-title text-success fw-bold">+ Registrar Gasto</h5>
                            <form onSubmit={agregarGasto}>
                                <input type="text" className="form-control mb-2" placeholder="¿Qué se compró?" 
                                    value={nuevoGasto.desc} onChange={e => setNuevoGasto({...nuevoGasto, desc: e.target.value})} required />
                                <input type="number" className="form-control mb-2" placeholder="Monto (S/.)" 
                                    value={nuevoGasto.monto} onChange={e => setNuevoGasto({...nuevoGasto, monto: e.target.value})} required />
                                <input type="text" className="form-control mb-2" placeholder="¿Quién pagó?" 
                                    value={nuevoGasto.pagador} onChange={e => setNuevoGasto({...nuevoGasto, pagador: e.target.value})} />
                                <button className="btn btn-success w-100">Guardar Gasto</button>
                            </form>
                        </div>
                    </div>
                </div>
             </div>
        )}

      </div>
    </div>
  );
}