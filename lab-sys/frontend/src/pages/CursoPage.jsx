import { useState, useEffect } from 'react';
import { FaGraduationCap, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const cursoService = createCrudService('cursos');
const instituicaoService = createCrudService('instituicoes');

function CursoPage() {
  const [cursos, setCursos] = useState([]);
  const [instituicoes, setInstituicoes] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    turnos: '',
    instituicaoId: '',
    status: true
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCursos();
    fetchInstituicoes();
  }, []);

  const fetchCursos = async () => {
    try {
      const data = await cursoService.getAll();
      setCursos(data);
    } catch (error) {
      console.error('Erro ao buscar cursos:', error);
    }
  };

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
        const dataToSend = {
          ...formData,
          turnos: formData.turnos.split(',').map(t => t.trim()),
          status: formData.status
        };
        await cursoService.update(editingId, dataToSend);
      } else {
        const dataToSend = {
          ...formData,
          turnos: formData.turnos.split(',').map(t => t.trim()),
          status: formData.status
        };
        await cursoService.create(dataToSend);
      }
      setFormData({ nome: '', turnos: '', instituicaoId: '', status: true });
      setEditingId(null);
      fetchCursos();
    } catch (error) {
      console.error('Erro ao salvar curso:', error);
    }
  };

  const handleEdit = (curso) => {
    setFormData({
      nome: curso.nome,
      turnos: Array.isArray(curso.turnos) ? curso.turnos.join(', ') : curso.turnos,
      instituicaoId: curso.instituicaoId?._id || curso.instituicaoId,
      status: curso.status
    });
    setEditingId(curso._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este curso?')) {
      try {
        await cursoService.delete(id);
        fetchCursos();
      } catch (error) {
        console.error('Erro ao excluir curso:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Cursos</h1>
        <p className="page-subtitle">Gerencie os cursos oferecidos pelas instituições</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaGraduationCap />
            <h2 className="card-title">{editingId ? 'Editar' : 'Novo'} Curso</h2>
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
                <label className="form-label">Turnos:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.turnos}
                  onChange={(e) => setFormData({...formData, turnos: e.target.value})}
                  placeholder="Ex: Matutino, Vespertino"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Instituição:</label>
                <select
                  className="form-input"
                  value={formData.instituicaoId}
                  onChange={(e) => setFormData({...formData, instituicaoId: e.target.value})}
                  required
                >
                  <option value="">Selecione uma instituição</option>
                  {instituicoes.map((inst) => (
                    <option key={inst._id} value={inst._id}>
                      {inst.nome}
                    </option>
                  ))}
                </select>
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
                    setFormData({ nome: '', turnos: '', instituicaoId: '', status: true });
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
                  <th>Turnos</th>
                  <th>Instituição</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {cursos.map((curso) => (
                  <tr key={curso._id}>
                    <td>{curso.nome}</td>
                    <td>{Array.isArray(curso.turnos) ? curso.turnos.join(', ') : curso.turnos}</td>
                    <td>{curso.instituicaoId?.nome || '-'}</td>
                    <td>
                      <span className={`status-badge ${curso.status ? 'status-active' : 'status-inactive'}`}>
                        {curso.status ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(curso)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(curso._id)}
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

export default CursoPage;