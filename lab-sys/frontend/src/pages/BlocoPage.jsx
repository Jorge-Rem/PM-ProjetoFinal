import { useState, useEffect } from 'react';
import { FaClock, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const blocoService = createCrudService('blocos');

function BlocoPage() {
  const [blocos, setBlocos] = useState([]);
  const [formData, setFormData] = useState({
    turno: '',
    diaSemana: '',
    inicio: '',
    fim: '',
    ordem: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchBlocos();
  }, []);

  const fetchBlocos = async () => {
    try {
      const data = await blocoService.getAll();
      setBlocos(data);
    } catch (error) {
      console.error('Erro ao buscar blocos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // --- CORREÇÃO DE TIPO AQUI ---
      const dataToSend = {
        ...formData,
        ordem: Number(formData.ordem) // Importante: Converter para Número
      };
      
      if (editingId) {
        await blocoService.update(editingId, dataToSend);
      } else {
        await blocoService.create(dataToSend);
      }
      setFormData({ turno: '', diaSemana: '', inicio: '', fim: '', ordem: '' });
      setEditingId(null);
      fetchBlocos();
    } catch (error) {
      console.error('Erro ao salvar bloco:', error);
    }
  };

  const handleEdit = (bloco) => {
    setFormData(bloco);
    setEditingId(bloco._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este bloco?')) {
      try {
        await blocoService.delete(id);
        fetchBlocos();
      } catch (error) {
        console.error('Erro ao excluir bloco:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Blocos de Horário</h1>
        <p className="page-subtitle">Gerencie os blocos de horário das aulas</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaClock />
            <h2 className="card-title">{editingId ? 'Editar' : 'Novo'} Bloco</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Turno:</label>
                <select
                  className="form-input"
                  value={formData.turno}
                  onChange={(e) => setFormData({...formData, turno: e.target.value})}
                  required
                >
                  <option value="">Selecione o turno</option>
                  <option value="Matutino">Matutino</option>
                  <option value="Vespertino">Vespertino</option>
                  <option value="Noturno">Noturno</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Dia da Semana:</label>
                <select
                  className="form-input"
                  value={formData.diaSemana}
                  onChange={(e) => setFormData({...formData, diaSemana: e.target.value})}
                  required
                >
                  <option value="">Selecione o dia</option>
                  <option value="Segunda">Segunda</option>
                  <option value="Terça">Terça</option>
                  <option value="Quarta">Quarta</option>
                  <option value="Quinta">Quinta</option>
                  <option value="Sexta">Sexta</option>
                  <option value="Sábado">Sábado</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Horário de Início:</label>
                <input
                  type="time"
                  className="form-input"
                  value={formData.inicio}
                  onChange={(e) => setFormData({...formData, inicio: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Horário de Fim:</label>
                <input
                  type="time"
                  className="form-input"
                  value={formData.fim}
                  onChange={(e) => setFormData({...formData, fim: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Ordem:</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.ordem}
                  onChange={(e) => setFormData({...formData, ordem: e.target.value})}
                  required
                />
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
                    setFormData({ turno: '', diaSemana: '', inicio: '', fim: '', ordem: '' });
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
                  <th>Turno</th>
                  <th>Dia da Semana</th>
                  <th>Início</th>
                  <th>Fim</th>
                  <th>Ordem</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {blocos.map((bloco) => (
                  <tr key={bloco._id}>
                    <td>{bloco.turno}</td>
                    <td>{bloco.diaSemana}</td>
                    <td>{bloco.inicio}</td>
                    <td>{bloco.fim}</td>
                    <td>{bloco.ordem}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(bloco)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(bloco._id)}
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

export default BlocoPage;