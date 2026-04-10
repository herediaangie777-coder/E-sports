import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useToast } from '../components/Toast';

const PlataformasPage = () => {
  const [plataformas, setPlataformas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlataforma, setEditingPlataforma] = useState(null);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    fabricante: '',
    anio_lanzamiento: ''
  });

  useEffect(() => {
    fetchPlataformas();
  }, []);

  const fetchPlataformas = async () => {
    try {
      setLoading(true);
      const response = await api.get('/plataformas/');
      // Usar response.data.results porque Django REST Framework devuelve paginación
      setPlataformas(response.data.results || response.data);
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al cargar plataformas', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredPlataformas = plataformas.filter(plataforma =>
    plataforma.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    setEditingPlataforma(null);
    setFormData({
      nombre: '',
      descripcion: '',
      fabricante: '',
      anio_lanzamiento: ''
    });
    setModalOpen(true);
  };

  const handleEdit = (plataforma) => {
    setEditingPlataforma(plataforma);
    setFormData({
      nombre: plataforma.nombre,
      descripcion: plataforma.descripcion || '',
      fabricante: plataforma.fabricante || '',
      anio_lanzamiento: plataforma.anio_lanzamiento || ''
    });
    setModalOpen(true);
  };

  const handleDelete = async (plataforma) => {
    if (window.confirm(`¿Estás seguro de eliminar "${plataforma.nombre}"?`)) {
      try {
        await api.delete(`/plataformas/${plataforma.id}/`);
        addToast('Plataforma eliminada exitosamente', 'success');
        fetchPlataformas();
      } catch (error) {
        addToast(error.friendlyMessage || 'Error al eliminar plataforma', 'error');
      }
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      if (editingPlataforma) {
        await api.put(`/plataformas/${editingPlataforma.id}/`, formData);
        addToast('Plataforma actualizada exitosamente', 'success');
      } else {
        await api.post('/plataformas/', formData);
        addToast('Plataforma creada exitosamente', 'success');
      }
      
      setModalOpen(false);
      fetchPlataformas();
    } catch (error) {
      addToast(error.friendlyMessage || 'Error al guardar plataforma', 'error');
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
    { key: 'descripcion', label: 'Descripción' },
    { key: 'fabricante', label: 'Fabricante' },
    { key: 'anio_lanzamiento', label: 'Año Lanzamiento' }
  ];

  return (
    <div className="main-content">
      <div className="card">
        <div className="page-header">
          <h1>Gestión de Plataformas</h1>
          <button className="btn btn-primary" onClick={handleCreate}>
            Nueva Plataforma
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
          {filteredPlataformas.length} plataforma{filteredPlataformas.length !== 1 ? 's' : ''} encontrada{filteredPlataformas.length !== 1 ? 's' : ''}
        </div>

        <DataTable
          columns={columns}
          data={filteredPlataformas}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPlataforma ? 'Editar Plataforma' : 'Nueva Plataforma'}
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
          <label className="form-label">Fabricante</label>
          <input
            type="text"
            name="fabricante"
            className="input"
            value={formData.fabricante}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Año de Lanzamiento</label>
          <input
            type="number"
            name="anio_lanzamiento"
            className="input"
            value={formData.anio_lanzamiento}
            onChange={handleInputChange}
            min="1950"
            max="2030"
          />
        </div>
      </Modal>
    </div>
  );
};

export default PlataformasPage;
