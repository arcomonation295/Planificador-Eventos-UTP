import React, { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

ChartJS.register(ArcElement, Tooltip, Legend);
const API_URL = 'http://localhost:5066/api';

export const DetalleEvento = () => {
  const { id } = useParams();
  const [evento, setEvento] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('resumen');

  const [invitados, setInvitados] = useState<any[]>([]);
  const [tareas, setTareas] = useState<any[]>([]);
  const [gastos, setGastos] = useState<any[]>([]);
  const [fotos, setFotos] = useState<any[]>([]); // NUEVO: Fotos

  const [nuevoInvitado, setNuevoInvitado] = useState({ nombre: '', email: '' });
  const [nuevaTarea, setNuevaTarea] = useState({ texto: '', encargado: '' });
  const [nuevoGasto, setNuevoGasto] = useState({ desc: '', monto: '', pagador: '' });
  const [nuevaFotoURL, setNuevaFotoURL] = useState(''); // Input foto

  const cargarTodo = useCallback(async () => {
      try {
          const resEv = await axios.get(`${API_URL}/eventos`);
          const ev = resEv.data.find((e:any) => e.idEvento === Number(id));
          setEvento(ev);
          
          if(ev) {
            const [resInv, resTar, resGas, resFotos] = await Promise.all([
                axios.get(`${API_URL}/detalles/invitados/${id}`),
                axios.get(`${API_URL}/detalles/tareas/${id}`),
                axios.get(`${API_URL}/detalles/gastos/${id}`),
                // Solo cargamos fotos si el álbum está habilitado, sino array vacio
                ev.permitirAlbum ? axios.get(`${API_URL}/detalles/multimedia/${id}`) : Promise.resolve({data: []})
            ]);
            setInvitados(resInv.data);
            setTareas(resTar.data);
            setGastos(resGas.data);
            setFotos(resFotos.data);
          }
      } catch (error) { console.error(error); }
  }, [id]);

  useEffect(() => { cargarTodo(); }, [cargarTodo]);

  // FUNCIONES DE GUARDADO...
  const agregarInvitado = async (e:any) => {
      e.preventDefault();
      await axios.post(`${API_URL}/detalles/invitados`, { idEvento: id, nombre: nuevoInvitado.nombre, email: nuevoInvitado.email, estado: 'Pendiente' });
      setNuevoInvitado({ nombre: '', email: '' });
      cargarTodo();
  };
  const agregarTarea = async (e:any) => {
      e.preventDefault();
      await axios.post(`${API_URL}/detalles/tareas`, { idEvento: id, texto: nuevaTarea.texto, encargado: nuevaTarea.encargado || 'Nadie', completada: false });
      setNuevaTarea({ texto: '', encargado: '' });
      cargarTodo();
  };
  const agregarGasto = async (e:any) => {
      e.preventDefault();
      await axios.post(`${API_URL}/detalles/gastos`, { idEvento: id, descripcion: nuevoGasto.desc, monto: Number(nuevoGasto.monto), pagador: nuevoGasto.pagador });
      setNuevoGasto({ desc: '', monto: '', pagador: '' });
      cargarTodo();
  };
  const agregarFoto = async (e:any) => {
      e.preventDefault();
      if(!nuevaFotoURL) return;
      await axios.post(`${API_URL}/detalles/multimedia`, { idEvento: id, urlImagen: nuevaFotoURL });
      setNuevaFotoURL('');
      cargarTodo();
      Swal.fire({ icon: 'success', title: 'Foto agregada', timer: 1000, showConfirmButton: false });
  };

  const descargarPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18); doc.text(`Reporte: ${evento.titulo}`, 14, 22);
    const datos = gastos.map(g => [g.descripcion, g.pagador, `S/. ${g.monto}`]);
    autoTable(doc, { startY: 45, head: [['Item', 'Pagó', 'Monto']], body: datos });
    doc.save(`Reporte_${evento.titulo}.pdf`);
  };

  // Lógica para mostrar pestaña Album solo si está permitido
  const tabs = ['resumen', 'invitados', 'tareas', 'gastos'];
  if (evento?.permitirAlbum) tabs.push('album'); // <--- MAGIA AQUÍ

  if (!evento) return <div className="text-center mt-5">Cargando...</div>;
  
  const totalG = gastos.reduce((sum, g) => sum + g.monto, 0);
  const dataPie = { labels: gastos.map(g => g.descripcion), datasets: [{ data: gastos.map(g => g.monto), backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'] }] };

  return (
    <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="container mt-4 mb-5">
      <div className="bg-success text-white p-4 rounded mb-4 shadow d-flex justify-content-between align-items-center">
        <div><h1 className="fw-bold">{evento.titulo}</h1><p className="mb-0">📅 {new Date(evento.fecha).toLocaleDateString()}</p></div>
        <Link to="/dashboard" className="btn btn-light text-success fw-bold">Volver</Link>
      </div>

      <ul className="nav nav-tabs nav-justified mb-4">
        {tabs.map(tab => (
            <li className="nav-item" key={tab}>
                <button className={`nav-link fw-bold py-3 ${activeTab === tab ? 'active text-success bg-white shadow-sm' : 'text-secondary bg-light'}`} onClick={() => setActiveTab(tab)}>{tab.toUpperCase()}</button>
            </li>
        ))}
      </ul>

      <AnimatePresence mode='wait'>
        {activeTab === 'resumen' && (
            <motion.div key="res" variants={{hidden:{opacity:0}, visible:{opacity:1}}} initial="hidden" animate="visible" className="row">
                <div className="col-md-4"><div className="card bg-primary text-white p-3 text-center"><h3>{invitados.length}</h3> Invitados</div></div>
                <div className="col-md-4"><div className="card bg-warning text-white p-3 text-center"><h3>{tareas.length}</h3> Tareas</div></div>
                <div className="col-md-4"><div className="card bg-danger text-white p-3 text-center"><h3>S/. {totalG}</h3> Gastos</div></div>
                <div className="col-md-6 mx-auto mt-4"><div className="card p-3"><Pie data={dataPie} /></div></div>
            </motion.div>
        )}

        {/* CÓDIGO DE INVITADOS/TAREAS/GASTOS IGUAL QUE ANTES (Omitido para brevedad, úsalo del paso anterior) */}
        {activeTab === 'invitados' && (
             <div className="row">
                 <div className="col-md-8"><ul className="list-group">{invitados.map(i=><li key={i.id} className="list-group-item">{i.nombre} ({i.email})</li>)}</ul></div>
                 <div className="col-md-4"><form onSubmit={agregarInvitado} className="card p-3"><input className="form-control mb-2" value={nuevoInvitado.nombre} onChange={e=>setNuevoInvitado({...nuevoInvitado, nombre:e.target.value})} placeholder="Nombre"/><input className="form-control mb-2" value={nuevoInvitado.email} onChange={e=>setNuevoInvitado({...nuevoInvitado, email:e.target.value})} placeholder="Email"/><button className="btn btn-success w-100">Agregar</button></form></div>
             </div>
        )}
        {activeTab === 'tareas' && (
             <div className="row">
                 <div className="col-md-8"><ul className="list-group">{tareas.map(t=><li key={t.id} className="list-group-item">{t.texto} ({t.encargado})</li>)}</ul></div>
                 <div className="col-md-4"><form onSubmit={agregarTarea} className="card p-3"><input className="form-control mb-2" value={nuevaTarea.texto} onChange={e=>setNuevaTarea({...nuevaTarea, texto:e.target.value})} placeholder="Tarea"/><select className="form-select mb-2" value={nuevaTarea.encargado} onChange={e=>setNuevaTarea({...nuevaTarea, encargado:e.target.value})}><option value="">-- Encargado --</option>{invitados.map(i=><option key={i.id} value={i.nombre}>{i.nombre}</option>)}</select><button className="btn btn-success w-100">Agregar</button></form></div>
             </div>
        )}
        {activeTab === 'gastos' && (
             <div className="row">
                 <div className="col-md-8"><div className="d-flex justify-content-end mb-2"><button className="btn btn-danger btn-sm" onClick={descargarPDF}>PDF</button></div><table className="table"><tbody>{gastos.map(g=><tr key={g.id}><td>{g.descripcion}</td><td>S/. {g.monto}</td></tr>)}</tbody></table></div>
                 <div className="col-md-4"><form onSubmit={agregarGasto} className="card p-3"><input className="form-control mb-2" value={nuevoGasto.desc} onChange={e=>setNuevoGasto({...nuevoGasto, desc:e.target.value})} placeholder="Gasto"/><input className="form-control mb-2" value={nuevoGasto.monto} onChange={e=>setNuevoGasto({...nuevoGasto, monto:e.target.value})} placeholder="Monto"/><select className="form-select mb-2" value={nuevoGasto.pagador} onChange={e=>setNuevoGasto({...nuevoGasto, pagador:e.target.value})}><option value="">-- Pagador --</option>{invitados.map(i=><option key={i.id} value={i.nombre}>{i.nombre}</option>)}</select><button className="btn btn-success w-100">Agregar</button></form></div>
             </div>
        )}

        {/* PESTAÑA NUEVA: ÁLBUM */}
        {activeTab === 'album' && (
            <motion.div key="album" variants={{hidden:{opacity:0}, visible:{opacity:1}}} initial="hidden" animate="visible" className="row">
                <div className="col-12 mb-3">
                    <form onSubmit={agregarFoto} className="card p-4 bg-light shadow-sm d-flex flex-row gap-2 align-items-center">
                        <label className="fw-bold text-nowrap">🔗 Agregar Foto (URL):</label>
                        <input className="form-control" value={nuevaFotoURL} onChange={e=>setNuevaFotoURL(e.target.value)} placeholder="Ej: https://via.placeholder.com/150" />
                        <button className="btn btn-primary text-nowrap">Subir</button>
                    </form>
                </div>
                <div className="col-12">
                    <div className="row g-3">
                        {fotos.length === 0 && <div className="text-center text-muted col-12 p-5">No hay fotos aún. ¡Sube la primera!</div>}
                        {fotos.map(f => (
                            <div className="col-md-3" key={f.id}>
                                <div className="card h-100 shadow-sm border-0 overflow-hidden">
                                    <img src={f.urlImagen} alt="Recuerdo" className="card-img-top" style={{height:'200px', objectFit:'cover'}} 
                                         onError={(e:any)=>{e.target.src='https://via.placeholder.com/300?text=Error+Imagen'}}/>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}