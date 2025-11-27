import { useState, useEffect } from 'react';
import { FaFlask, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const laboratorioService = createCrudService('laboratorios');

function LaboratorioPage() {
  const [laboratorios, setLaboratorios] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    capacidade: '',
    localizacao: '',
    status: 'ativo'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchLaboratorios();
  }, []);

  const fetchLaboratorios = async () => {
    try {
      const data = await laboratorioService.getAll();
      setLaboratorios(data);
    } catch (error) {
      console.error('Erro ao buscar laboratórios:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // --- CORREÇÃO DE TIPOS ---
      const dataToSend = {
        ...formData,
        capacidade: Number(formData.capacidade), // Garante que é número
        status: formData.status === 'ativo'      // Converte para Boolean
      };
      
      if (editingId) {
        await laboratorioService.update(editingId, dataToSend);
      } else {
        await laboratorioService.create(dataToSend);
      }
      
      setFormData({ nome: '', capacidade: '', localizacao: '', status: 'ativo' });
      setEditingId(null);
      fetchLaboratorios();
    } catch (error) {
      console.error('Erro ao salvar laboratório:', error);
    }
  };

  const handleEdit = (laboratorio) => {
    // --- CORREÇÃO NA EDIÇÃO ---
    setFormData({
      ...laboratorio,
      status: laboratorio.status ? 'ativo' : 'inativo' // Converte Boolean para String
    });
    setEditingId(laboratorio._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este laboratório?')) {
      try {
        await laboratorioService.delete(id);
        fetchLaboratorios();
      } catch (error) {
        console.error('Erro ao excluir laboratório:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Laboratórios</h1>
        <p className="page-subtitle">Gerencie os laboratórios disponíveis</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaFlask />
            <h2 className="card-title">{editingId ? 'Editar' : 'Novo'} Laboratório</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Nome/Identificador:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Capacidade:</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.capacidade}
                  onChange={(e) => setFormData({...formData, capacidade: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Localização:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.localizacao}
                  onChange={(e) => setFormData({...formData, localizacao: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status:</label>
                <select
                  className="form-input"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="ativo">Ativo</option>
                  <option value="inativo">Inativo</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Atualizar' : 'Cadastrar'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({ nome: '', capacidade: '', localizacao: '', status: 'ativo' });
                  }}
                  style={{ marginLeft: '10px' }}
                >
                  Cancelar
                </button>
              )}
            </form>
          </div>
        </div>

        <div className="table-card">
          <div className="table-wrapper">
            <table className="table">
              <thead className="table-header">
                <tr>
                  <th>Nome</th>
                  <th>Capacidade</th>
                  <th>Localização</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {laboratorios.map((laboratorio) => (
                  <tr key={laboratorio._id}>
                    <td>{laboratorio.nome}</td>
                    <td>{laboratorio.capacidade}</td>
                    <td>{laboratorio.localizacao || '-'}</td>
                    <td>
                      {/* --- CORREÇÃO NA VISUALIZAÇÃO --- */}
                      <span className={`status-badge ${laboratorio.status ? 'status-active' : 'status-inactive'}`}>
                        {laboratorio.status ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(laboratorio)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(laboratorio._id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LaboratorioPage;