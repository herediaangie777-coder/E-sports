import React from 'react';

const DataTable = ({ columns, data, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="spinner"></div>;
  }

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">No hay datos disponibles</div>
        <p>No se encontraron registros</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column.key}>{column.label}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item.id}>
              {columns.map(column => (
                <td key={column.key}>
                  {column.render ? column.render(item[column.key], item) : item[column.key]}
                </td>
              ))}
              <td>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => onEdit(item)}
                  style={{ marginRight: '0.5rem' }}
                >
                  Editar
                </button>
                <button 
                  className="btn btn-danger" 
                  onClick={() => onDelete(item)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
