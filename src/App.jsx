import { useState } from 'react'
import './App.css'

export default function App() {
  const [activos, setActivos] = useState([
    { id: 1, nombre: 'Computador Dell', estado: 'Activo', ubicacion: 'Oficina 101' },
    { id: 2, nombre: 'Impresora HP', estado: 'Activo', ubicacion: 'Oficina 102' },
    { id: 3, nombre: 'Proyector Epson', estado: 'Inactivo', ubicacion: 'Sala Reuniones' },
    { id: 4, nombre: 'Monitor Samsung', estado: 'Activo', ubicacion: 'Oficina 103' },
    { id: 5, nombre: 'Teclado Logitech', estado: 'Activo', ubicacion: 'Oficina 101' },
    { id: 6, nombre: 'Mouse Inalámbrico', estado: 'Activo', ubicacion: 'Oficina 102' },
    { id: 7, nombre: 'Laptop Lenovo', estado: 'Mantenimiento', ubicacion: 'Taller' },
    { id: 8, nombre: 'Aire Acondicionado', estado: 'Activo', ubicacion: 'Sala Principal' },
    { id: 9, nombre: 'Silla Ergonómica', estado: 'Activo', ubicacion: 'Oficina 104' },
    { id: 10, nombre: 'Escritorio', estado: 'Activo', ubicacion: 'Oficina 105' },
    { id: 11, nombre: 'Teléfono IP', estado: 'Inactivo', ubicacion: 'Recepción' },
    { id: 12, nombre: 'Router Cisco', estado: 'Activo', ubicacion: 'Cuarto Servidores' },
    { id: 13, nombre: 'Switch de Red', estado: 'Activo', ubicacion: 'Cuarto Servidores' },
    { id: 14, nombre: 'UPS APC', estado: 'Activo', ubicacion: 'Cuarto Servidores' },
    { id: 15, nombre: 'Servidor Dell', estado: 'Activo', ubicacion: 'Cuarto Servidores' },
    { id: 16, nombre: 'Cámara Seguridad', estado: 'Activo', ubicacion: 'Entrada' },
    { id: 17, nombre: 'Escáner Canon', estado: 'Inactivo', ubicacion: 'Archivo' },
    { id: 18, nombre: 'Tablet Samsung', estado: 'Activo', ubicacion: 'Bodega' },
    { id: 19, nombre: 'Disco Externo', estado: 'Activo', ubicacion: 'Oficina 101' },
    { id: 20, nombre: 'Webcam Logitech', estado: 'Activo', ubicacion: 'Sala Reuniones' },
  ])

  const [mostrarForm, setMostrarForm] = useState(false)
  const [nuevoActivo, setNuevoActivo] = useState({ nombre: '', estado: 'Activo', ubicacion: '' })

  const agregarActivo = () => {
    if (!nuevoActivo.nombre || !nuevoActivo.ubicacion) {
      alert('Completa todos los campos')
      return
    }
    const id = activos.length > 0 ? Math.max(...activos.map(a => a.id)) + 1 : 1
    setActivos([...activos, { id, ...nuevoActivo }])
    setNuevoActivo({ nombre: '', estado: 'Activo', ubicacion: '' })
    setMostrarForm(false)
  }

  const eliminarActivo = (id) => {
    if (confirm('¿Eliminar este activo?')) {
      setActivos(activos.filter(a => a.id !== id))
    }
  }

  return (
    <div className="container">
      <h1>Activos</h1>

      <button className="btn-agregar" onClick={() => setMostrarForm(!mostrarForm)}>
        {mostrarForm ? 'Cancelar' : 'Agregar Activo'}
      </button>

      {mostrarForm && (
        <div className="form">
          <input
            placeholder="Nombre"
            value={nuevoActivo.nombre}
            onChange={(e) => setNuevoActivo({ ...nuevoActivo, nombre: e.target.value })}
          />
          <input
            placeholder="Ubicación"
            value={nuevoActivo.ubicacion}
            onChange={(e) => setNuevoActivo({ ...nuevoActivo, ubicacion: e.target.value })}
          />
          <select
            value={nuevoActivo.estado}
            onChange={(e) => setNuevoActivo({ ...nuevoActivo, estado: e.target.value })}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
            <option value="Mantenimiento">Mantenimiento</option>
          </select>
          <button className="btn-guardar" onClick={agregarActivo}>Guardar</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Estado</th>
            <th>Ubicación</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {activos.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.nombre}</td>
              <td>{a.estado}</td>
              <td>{a.ubicacion}</td>
              <td><button className="btn-eliminar" onClick={() => eliminarActivo(a.id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
