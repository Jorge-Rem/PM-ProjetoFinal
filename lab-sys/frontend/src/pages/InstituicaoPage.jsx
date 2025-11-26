import { useState, useEffect } from 'react';
import { FaBuilding, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const instituicaoService = createCrudService('instituicoes');

function InstituicaoPage() {
  const [instituicoes, setInstituicoes] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    sigla: '',
    cnpj: '',
    endereco: '',
    status: true
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchInstituicoes();
  }, []);

  const fetchInstituicoes = async () => {
    try {
      const data = await instituicaoService.getAll();
      setInstituicoes(data);
    } catch (error) {
      console.error('Erro ao buscar instituições:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await instituicaoService.update(editingId, formData);
      } else {
        await instituicaoService.create(formData);
      }
      setFormData({ nome: '', sigla: '', cnpj: '', endereco: '', status: true });
      setEditingId(null);
      fetchInstituicoes();
    } catch (error) {
      console.error('Erro ao salvar instituição:', error);
    }
  };

  const handleEdit = (instituicao) => {
    setFormData(instituicao);
    setEditingId(instituicao._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta instituição?')) {
      try {
        await instituicaoService.delete(id);
        fetchInstituicoes();
      } catch (error) {
        console.error('Erro ao excluir instituição:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Instituições</h1>
        <p className="page-subtitle">Gerencie as instituições de ensino do sistema</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaBuilding />
            <h2 className="card-title">{editingId ? 'Editar' : 'Nova'} Instituição</h2>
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
                <label className="form-label">Sigla:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.sigla}
                  onChange={(e) => setFormData({...formData, sigla: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">CNPJ:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.cnpj}
                  onChange={(e) => setFormData({...formData, cnpj: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Endereço:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.endereco}
                  onChange={(e) => setFormData({...formData, endereco: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status:</label>
                <select
                  className="form-input"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value === 'true'})}
                >
                  <option value={true}>Ativo</option>
                  <option value={false}>Inativo</option>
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
                    setFormData({ nome: '', sigla: '', cnpj: '', endereco: '', status: true });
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
                  <th>Sigla</th>
                  <th>CNPJ</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {instituicoes.map((instituicao) => (
                  <tr key={instituicao._id}>
                    <td>{instituicao.nome}</td>
                    <td>{instituicao.sigla}</td>
                    <td>{instituicao.cnpj || '-'}</td>
                    <td>
                      <span className={`status-badge ${instituicao.status ? 'status-active' : 'status-inactive'}`}>
                        {instituicao.status ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(instituicao)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(instituicao._id)}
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

export default InstituicaoPage;