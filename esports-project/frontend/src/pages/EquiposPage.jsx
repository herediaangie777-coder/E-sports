import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useToast } from '../components/Toast';

const EquiposPage = () => {
  const [equipos, setEquipos] = useState([]);
  const [juegos, setJuegos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEquipo, setEditingEquipo] = useState(null);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    nombre: '',
    nivel: 'principiante',
    puntos_totales: 0
  });

  const niveles = [
    { value: 'principiante', label: 'Principiante' },
    { value: 'intermedio', label: 'Intermedio' },
    { value: 'avanzado', label: 'Avanzado' },
    { value: 'pro', label: 'Pro' }
  ];

  useEffect(() => {
    fetchEquipos();
    fetchJuegos();
  }, []);

  const fetchEquipos = async () => {
    try {
      setLoading(true);
      const response = await api.get('/equipos/');
      // Usar response.data.results porque Django REST Framework devuelve paginación
      setEquipos(response.data.results || response.data);
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al cargar equipos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchJuegos = async () => {
    try {
      const response = await api.get('/juegos/');
      // Usar response.data.results porque Django REST Framework devuelve paginación
      setJuegos(response.data.results || response.data);
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al cargar juegos', 'error');
    }
  };

  const filteredEquipos = equipos.filter(equipo =>
    equipo.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    setEditingEquipo(null);
    setFormData({
      nombre: '',
      nivel: 'principiante',
      puntos_totales: 0
    });
    setModalOpen(true);
  };

  const handleEdit = (equipo) => {
    setEditingEquipo(equipo);
    setFormData({
      nombre: equipo.nombre,
      nivel: equipo.nivel,
      puntos_totales: equipo.puntos_totales || 0
    });
    setModalOpen(true);
  };

  const handleDelete = async (equipo) => {
    if (window.confirm(`¿Estás seguro de eliminar "${equipo.nombre}"?`)) {
      try {
        await api.delete(`/equipos/${equipo.id}/`);
        addToast('Equipo eliminado exitosamente', 'success');
        fetchEquipos();
      } catch (error) {
        addToast(error.friendlyMessage || 'Error al eliminar equipo', 'error');
      }
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      const dataToSend = {
        ...formData
      };
      
      if (editingEquipo) {
        await api.put(`/equipos/${editingEquipo.id}/`, dataToSend);
        addToast('Equipo actualizado exitosamente', 'success');
      } else {
        await api.post('/equipos/', dataToSend);
        addToast('Equipo creado exitosamente', 'success');
      }
      
      setModalOpen(false);
      fetchEquipos();
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al guardar equipo', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const columns = [
    { key: 'nombre', label: 'Nombre' },
    { key: 'nivel', label: 'Nivel' },
    { 
      key: 'juego_nombre', 
      label: 'Juego',
      render: (value) => value || 'Sin juego'
    },
    { key: 'puntos_totales', label: 'Puntos Totales' }
  ];

  return (
    <div className="main-content">
      <div className="card">
        <div className="page-header">
          <h1>Gestión de Equipos</h1>
          <button className="btn btn-primary" onClick={handleCreate}>
            Nuevo Equipo
          </button>
        </div>

        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="counter">
          {filteredEquipos.length} equipo{filteredEquipos.length !== 1 ? 's' : ''} encontrado{filteredEquipos.length !== 1 ? 's' : ''}
        </div>

        <DataTable
          columns={columns}
          data={filteredEquipos}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingEquipo ? 'Editar Equipo' : 'Nuevo Equipo'}
        onSave={handleSave}
        saving={saving}
      >
        <div className="form-group">
          <label className="form-label">Nombre *</label>
          <input
            type="text"
            name="nombre"
            className="input"
            value={formData.nombre}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Nivel</label>
          <select
            name="nivel"
            className="select"
            value={formData.nivel}
            onChange={handleInputChange}
          >
            {niveles.map(nivel => (
              <option key={nivel.value} value={nivel.value}>
                {nivel.label}
              </option>
            ))}
          </select>
        </div>

        
        <div className="form-group">
          <label className="form-label">Puntos Totales</label>
          <input
            type="number"
            name="puntos_totales"
            className="input"
            value={formData.puntos_totales}
            onChange={handleInputChange}
            min="0"
          />
        </div>
      </Modal>
    </div>
  );
};

export default EquiposPage;
