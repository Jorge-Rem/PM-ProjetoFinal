import { useState, useEffect } from 'react';
import { FaBook, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const disciplinaService = createCrudService('disciplinas');
const cursoService = createCrudService('cursos');
const professorService = createCrudService('professores');

function DisciplinaPage() {
  const [disciplinas, setDisciplinas] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [formData, setFormData] = useState({
    codigo: '',
    nome: '',
    cargaHoraria: '',
    cursoId: '',
    professorId: '',
    status: 'ativo'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDisciplinas();
    fetchCursos();
    fetchProfessores();
  }, []);

  const fetchDisciplinas = async () => {
    try {
      const data = await disciplinaService.getAll();
      setDisciplinas(data);
    } catch (error) {
      console.error('Erro ao buscar disciplinas:', error);
    }
  };

  const fetchCursos = async () => {
    try {
      const data = await cursoService.getAll();
      setCursos(data);
    } catch (error) {
      console.error('Erro ao buscar cursos:', error);
    }
  };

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
      // --- CORREÇÃO DE TIPOS AQUI ---
      const dataToSend = {
        ...formData,
        cargaHoraria: Number(formData.cargaHoraria), // Converte para Número
        professorId: formData.professorId || null,   // Envia null se estiver vazio
        status: formData.status === 'ativo'          // Converte para Boolean
      };
      
      if (editingId) {
        await disciplinaService.update(editingId, dataToSend);
      } else {
        await disciplinaService.create(dataToSend);
      }
      
      setFormData({ codigo: '', nome: '', cargaHoraria: '', cursoId: '', professorId: '', status: 'ativo' });
      setEditingId(null);
      fetchDisciplinas();
    } catch (error) {
      console.error('Erro ao salvar disciplina:', error);
    }
  };

  const handleEdit = (disciplina) => {
    setFormData({
      codigo: disciplina.codigo,
      nome: disciplina.nome,
      cargaHoraria: disciplina.cargaHoraria,
      cursoId: disciplina.cursoId?._id || disciplina.cursoId,
      professorId: disciplina.professorId?._id || disciplina.professorId || '',
      status: disciplina.status ? 'ativo' : 'inativo' // Converte de volta para String
    });
    setEditingId(disciplina._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta disciplina?')) {
      try {
        await disciplinaService.delete(id);
        fetchDisciplinas();
      } catch (error) {
        console.error('Erro ao excluir disciplina:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Disciplinas</h1>
        <p className="page-subtitle">Gerencie as disciplinas dos cursos</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaBook />
            <h2 className="card-title">{editingId ? 'Editar' : 'Nova'} Disciplina</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Código:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.codigo}
                  onChange={(e) => setFormData({...formData, codigo: e.target.value})}
                  required
                />
              </div>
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
                <label className="form-label">Carga Horária:</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.cargaHoraria}
                  onChange={(e) => setFormData({...formData, cargaHoraria: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Curso:</label>
                <select
                  className="form-input"
                  value={formData.cursoId}
                  onChange={(e) => setFormData({...formData, cursoId: e.target.value})}
                  required
                >
                  <option value="">Selecione um curso</option>
                  {cursos.map((curso) => (
                    <option key={curso._id} value={curso._id}>
                      {curso.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Professor:</label>
                <select
                  className="form-input"
                  value={formData.professorId}
                  onChange={(e) => setFormData({...formData, professorId: e.target.value})}
                >
                  <option value="">Selecione um professor (opcional)</option>
                  {professores.map((professor) => (
                    <option key={professor._id} value={professor._id}>
                      {professor.nome}
                    </option>
                  ))}
                </select>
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
                    setFormData({ codigo: '', nome: '', cargaHoraria: '', cursoId: '', professorId: '', status: 'ativo' });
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
                  <th>Código</th>
                  <th>Nome</th>
                  <th>Carga Horária</th>
                  <th>Curso</th>
                  <th>Professor</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {disciplinas.map((disciplina) => (
                  <tr key={disciplina._id}>
                    <td>{disciplina.codigo}</td>
                    <td>{disciplina.nome}</td>
                    <td>{disciplina.cargaHoraria}h</td>
                    <td>{disciplina.cursoId?.nome || '-'}</td>
                    <td>{disciplina.professorId?.nome || '-'}</td>
                    <td>
                      <span className={`status-badge ${disciplina.status ? 'status-active' : 'status-inactive'}`}>
                        {disciplina.status ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(disciplina)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(disciplina._id)}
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

export default DisciplinaPage;