import { useState, useEffect } from 'react';
import { FaCalendarAlt, FaEdit, FaTrash } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const aulaService = createCrudService('aulas');
const disciplinaService = createCrudService('disciplinas');
const professorService = createCrudService('professores');
const laboratorioService = createCrudService('laboratorios');
const blocoService = createCrudService('blocos');

function AlocacaoPage() {
  const [aulas, setAulas] = useState([]);
  const [disciplinas, setDisciplinas] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [laboratorios, setLaboratorios] = useState([]);
  const [blocos, setBlocos] = useState([]);
  const [blocosFiltrados, setBlocosFiltrados] = useState([]);
  const [formData, setFormData] = useState({
    semestre: '',
    cursoId: '',
    disciplinaId: '',
    professorId: '',
    laboratorioId: '',
    diaSemana: '',
    blocos: [],
    dataInicio: '',
    dataFim: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAulas();
    fetchDisciplinas();
    fetchProfessores();
    fetchLaboratorios();
    fetchBlocos();
  }, []);

  useEffect(() => {
    if (formData.diaSemana) {
      const filtrados = blocos.filter(bloco => bloco.diaSemana === formData.diaSemana);
      setBlocosFiltrados(filtrados);
    } else {
      setBlocosFiltrados([]);
    }
  }, [formData.diaSemana, blocos]);

  // Auto-preencher professor e curso ao selecionar disciplina
  useEffect(() => {
    if (formData.disciplinaId) {
      const disciplina = disciplinas.find(d => d._id === formData.disciplinaId);
      if (disciplina) {
        setFormData(prev => ({
          ...prev,
          professorId: disciplina.professorId?._id || disciplina.professorId || '',
          cursoId: disciplina.cursoId?._id || disciplina.cursoId || ''
        }));
      }
    }
  }, [formData.disciplinaId, disciplinas]);

  const fetchAulas = async () => {
    try {
      const data = await aulaService.getAll();
      setAulas(data);
    } catch (error) {
      console.error('Erro ao buscar aulas:', error);
    }
  };

  const fetchDisciplinas = async () => {
    try {
      const data = await disciplinaService.getAll();
      setDisciplinas(data);
    } catch (error) {
      console.error('Erro ao buscar disciplinas:', error);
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

  const fetchLaboratorios = async () => {
    try {
      const data = await laboratorioService.getAll();
      setLaboratorios(data);
    } catch (error) {
      console.error('Erro ao buscar laboratórios:', error);
    }
  };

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
    setError('');
    
    // --- REMOVIDA A VALIDAÇÃO DE BLOCOS VAZIOS ---
    
    try {
      if (editingId) {
        await aulaService.update(editingId, formData);
      } else {
        await aulaService.create(formData);
      }
      setFormData({
        semestre: '',
        cursoId: '',
        disciplinaId: '',
        professorId: '',
        laboratorioId: '',
        diaSemana: '',
        blocos: [],
        dataInicio: '',
        dataFim: ''
      });
      setEditingId(null);
      fetchAulas();
    } catch (error) {
      if (error.response && error.response.status === 409) {
        setError(error.response.data.msg); 
      } else if (error.response && error.response.status === 400) {
        setError(error.response.data.error || 'Dados inválidos.');
      } else {
        console.error('Erro ao salvar aula:', error);
        setError('Erro ao salvar aula. Verifique o console.');
      }
    }
  };

  const handleBlocoChange = (blocoId, checked) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        blocos: [...prev.blocos, blocoId]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        blocos: prev.blocos.filter(id => id !== blocoId)
      }));
    }
  };

  const handleEdit = (aula) => {
    setFormData({
      semestre: aula.semestre,
      cursoId: aula.cursoId?._id || aula.cursoId,
      disciplinaId: aula.disciplinaId?._id || aula.disciplinaId,
      professorId: aula.professorId?._id || aula.professorId,
      laboratorioId: aula.laboratorioId?._id || aula.laboratorioId,
      diaSemana: aula.diaSemana,
      blocos: aula.blocos?.map(b => b._id || b) || [],
      dataInicio: aula.dataInicio ? aula.dataInicio.split('T')[0] : '',
      dataFim: aula.dataFim ? aula.dataFim.split('T')[0] : ''
    });
    setEditingId(aula._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta aula?')) {
      try {
        await aulaService.delete(id);
        fetchAulas();
      } catch (error) {
        console.error('Erro ao excluir aula:', error);
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Alocação de Aulas</h1>
        <p className="page-subtitle">Gerencie a alocação de aulas nos laboratórios</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-header">
            <FaCalendarAlt />
            <h2 className="card-title">{editingId ? 'Editar' : 'Nova'} Alocação</h2>
          </div>
          <div className="card-body">
            {error && (
              <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px', marginBottom: '15px', border: '1px solid #f5c6cb' }}>
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Semestre:</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.semestre}
                  onChange={(e) => setFormData({...formData, semestre: e.target.value})}
                  placeholder="Ex: 2024.1"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Disciplina:</label>
                <select
                  className="form-input"
                  value={formData.disciplinaId}
                  onChange={(e) => setFormData({...formData, disciplinaId: e.target.value})}
                  required
                >
                  <option value="">Selecione uma disciplina</option>
                  {disciplinas.map((disciplina) => (
                    <option key={disciplina._id} value={disciplina._id}>
                      {disciplina.codigo} - {disciplina.nome}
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
                  required
                >
                  <option value="">Selecione um professor</option>
                  {professores.map((professor) => (
                    <option key={professor._id} value={professor._id}>
                      {professor.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Laboratório:</label>
                <select
                  className="form-input"
                  value={formData.laboratorioId}
                  onChange={(e) => setFormData({...formData, laboratorioId: e.target.value})}
                  required
                >
                  <option value="">Selecione um laboratório</option>
                  {laboratorios.map((laboratorio) => (
                    <option key={laboratorio._id} value={laboratorio._id}>
                      {laboratorio.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Dia da Semana:</label>
                <select
                  className="form-input"
                  value={formData.diaSemana}
                  onChange={(e) => setFormData({...formData, diaSemana: e.target.value, blocos: []})}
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
              {blocosFiltrados.length > 0 && (
                <div className="form-group">
                  <label className="form-label">Blocos de Horário:</label>
                  <div className="checkbox-group">
                    {blocosFiltrados.map((bloco) => (
                      <label key={bloco._id} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          className="form-checkbox"
                          checked={formData.blocos.includes(bloco._id)}
                          onChange={(e) => handleBlocoChange(bloco._id, e.target.checked)}
                          style={{ marginRight: '8px' }}
                        />
                        {bloco.inicio} - {bloco.fim} ({bloco.turno})
                      </label>
                    ))}
                  </div>
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Data de Início:</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.dataInicio}
                  onChange={(e) => setFormData({...formData, dataInicio: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Data de Fim:</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.dataFim}
                  onChange={(e) => setFormData({...formData, dataFim: e.target.value})}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Atualizar' : 'Alocar'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({
                      semestre: '',
                      cursoId: '',
                      disciplinaId: '',
                      professorId: '',
                      laboratorioId: '',
                      diaSemana: '',
                      blocos: [],
                      dataInicio: '',
                      dataFim: ''
                    });
                    setError('');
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
                  <th>Semestre</th>
                  <th>Disciplina</th>
                  <th>Professor</th>
                  <th>Laboratório</th>
                  <th>Dia</th>
                  <th>Horários</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {aulas.map((aula) => (
                  <tr key={aula._id}>
                    <td>{aula.semestre}</td>
                    <td>{aula.disciplinaId?.nome || '-'}</td>
                    <td>{aula.professorId?.nome || '-'}</td>
                    <td>{aula.laboratorioId?.nome || '-'}</td>
                    <td>{aula.diaSemana}</td>
                    <td>
                      {aula.blocos?.map(bloco => `${bloco.inicio}-${bloco.fim}`).join(', ') || '-'}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleEdit(aula)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(aula._id)}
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

export default AlocacaoPage;