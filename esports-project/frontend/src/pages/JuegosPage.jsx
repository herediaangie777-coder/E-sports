import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useToast } from '../components/Toast';

const JuegosPage = () => {
  const [juegos, setJuegos] = useState([]);
  const [plataformas, setPlataformas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJuego, setEditingJuego] = useState(null);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    nombre: '',
    genero: '',
    descripcion: '',
    plataforma_id: '',
    existencias: 0
  });

  useEffect(() => {
    fetchJuegos();
    fetchPlataformas();
  }, []);

  const fetchJuegos = async () => {
    try {
      setLoading(true);
      const response = await api.get('/juegos/');
      // Usar response.data.results porque Django REST Framework devuelve paginación
      setJuegos(response.data.results || response.data);
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al cargar juegos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchPlataformas = async () => {
    try {
      const response = await api.get('/plataformas/');
      // Usar response.data.results porque Django REST Framework devuelve paginación
      setPlataformas(response.data.results || response.data);
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al cargar plataformas', 'error');
    }
  };

  const filteredJuegos = juegos.filter(juego =>
    juego.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    setEditingJuego(null);
    setFormData({
      nombre: '',
      genero: '',
      descripcion: '',
      plataforma_id: '',
      existencias: 0
    });
    setModalOpen(true);
  };

  const handleEdit = (juego) => {
    setEditingJuego(juego);
    setFormData({
      nombre: juego.nombre,
      genero: juego.genero || '',
      descripcion: juego.descripcion || '',
      plataforma_id: juego.plataforma || '',
      existencias: juego.existencias || 0
    });
    setModalOpen(true);
  };

  const handleDelete = async (juego) => {
    if (window.confirm(`¿Estás seguro de eliminar "${juego.nombre}"?`)) {
      try {
        await api.delete(`/juegos/${juego.id}/`);
        addToast('Juego eliminado exitosamente', 'success');
        fetchJuegos();
      } catch (error) {
        addToast(error.friendlyMessage || 'Error al eliminar juego', 'error');
      }
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      const dataToSend = {
        ...formData,
        plataforma_id: formData.plataforma_id || null
      };
      
      if (editingJuego) {
        await api.put(`/juegos/${editingJuego.id}/`, dataToSend);
        addToast('Juego actualizado exitosamente', 'success');
      } else {
        await api.post('/juegos/', dataToSend);
        addToast('Juego creado exitosamente', 'success');
      }
      
      setModalOpen(false);
      fetchJuegos();
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al guardar juego', 'error');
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
    { key: 'genero', label: 'Género' },
    { 
      key: 'plataforma_nombre', 
      label: 'Plataforma',
      render: (value) => value || 'Sin plataforma'
    },
    { key: 'existencias', label: 'Existencias' }
  ];

  return (
    <div className="main-content">
      <div className="card">
        <div className="page-header">
          <h1>Gestión de Juegos</h1>
          <button className="btn btn-primary" onClick={handleCreate}>
            Nuevo Juego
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
          {filteredJuegos.length} juego{filteredJuegos.length !== 1 ? 's' : ''} encontrado{filteredJuegos.length !== 1 ? 's' : ''}
        </div>

        <DataTable
          columns={columns}
          data={filteredJuegos}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingJuego ? 'Editar Juego' : 'Nuevo Juego'}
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
          <label className="form-label">Género</label>
          <input
            type="text"
            name="genero"
            className="input"
            value={formData.genero}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Descripción</label>
          <textarea
            name="descripcion"
            className="input"
            value={formData.descripcion}
            onChange={handleInputChange}
            rows="3"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Plataforma</label>
          <select
            name="plataforma_id"
            className="select"
            value={formData.plataforma_id}
            onChange={handleInputChange}
          >
            <option value="">Seleccionar plataforma</option>
            {plataformas.map(plataforma => (
              <option key={plataforma.id} value={plataforma.id}>
                {plataforma.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Existencias</label>
          <input
            type="number"
            name="existencias"
            className="input"
            value={formData.existencias}
            onChange={handleInputChange}
            min="0"
          />
        </div>
      </Modal>
    </div>
  );
};

export default JuegosPage;
