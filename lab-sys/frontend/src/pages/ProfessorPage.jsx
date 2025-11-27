import { useState, useEffect } from 'react';
import { FaChalkboardTeacher, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const professorService = createCrudService('professores');

function ProfessorPage() {
  const [professores, setProfessores] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    emailInstitucional: '',
    telefone: '',
    status: 'ativo'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProfessores();
  }, []);

  const fetchProfessores = async () => {
    try {
      const data = await professorService.getAll();
      setProfessores(data);
    } catch (error) {
      console.error('Erro ao buscar professores:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // --- CORREÇÃO 1: Conversão para Boolean antes de salvar ---
      const dataToSend = {
        ...formData,
        status: formData.status === 'ativo' // Converte string para boolean
      };

      if (editingId) {
        await professorService.update(editingId, dataToSend);
      } else {
        await professorService.create(dataToSend);
      }
      
      setFormData({ nome: '', emailInstitucional: '', telefone: '', status: 'ativo' });
      setEditingId(null);
      fetchProfessores();
    } catch (error) {
      console.error('Erro ao salvar professor:', error);
    }
  };

  const handleEdit = (professor) => {
    // --- CORREÇÃO 2: Conversão de volta para string ao editar ---
    setFormData({
      ...professor,
      status: professor.status ? 'ativo' : 'inativo'
    });
    setEditingId(professor._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este professor?')) {
      try {
        await professorService.delete(id);
        fetchProfessores();
      } catch (error) {
        console.error('Erro ao excluir professor:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Professores</h1>
        <p className="page-subtitle">Gerencie o corpo docente da instituição</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaChalkboardTeacher />
            <h2 className="card-title">{editingId ? 'Editar' : 'Novo'} Professor</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Nome:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">E-mail Institucional:</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.emailInstitucional}
                  onChange={(e) => setFormData({...formData, emailInstitucional: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Telefone:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.telefone}
                  onChange={(e) => setFormData({...formData, telefone: e.target.value})}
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
                    setFormData({ nome: '', emailInstitucional: '', telefone: '', status: 'ativo' });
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
                  <th>E-mail</th>
                  <th>Telefone</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {professores.map((professor) => (
                  <tr key={professor._id}>
                    <td>{professor.nome}</td>
                    <td>{professor.emailInstitucional}</td>
                    <td>{professor.telefone || '-'}</td>
                    <td>
                      {/* --- CORREÇÃO 3: Exibição correta do booleano --- */}
                      <span className={`status-badge ${professor.status ? 'status-active' : 'status-inactive'}`}>
                        {professor.status ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(professor)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(professor._id)}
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

export default ProfessorPage;