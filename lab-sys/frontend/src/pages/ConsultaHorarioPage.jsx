import { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { createCrudService } from '../services/api';

const aulaService = createCrudService('aulas');
const laboratorioService = createCrudService('laboratorios');
const professorService = createCrudService('professores');
const cursoService = createCrudService('cursos');
const blocoService = createCrudService('blocos');

function ConsultaHorarioPage() {
  const [aulas, setAulas] = useState([]);
  const [laboratorios, setLaboratorios] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [blocos, setBlocos] = useState([]);
  const [filtroLab, setFiltroLab] = useState('');
  const [filtroProf, setFiltroProf] = useState('');
  const [filtroCurso, setFiltroCurso] = useState('');
  const [blocosUnicos, setBlocosUnicos] = useState([]);

  const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

  useEffect(() => {
    fetchDados();
  }, []);

  useEffect(() => {
    // Agrupar blocos únicos por horário
    const blocosAgrupados = blocos.reduce((acc, bloco) => {
      const chave = `${bloco.inicio}-${bloco.fim}`;
      if (!acc.find(b => `${b.inicio}-${b.fim}` === chave)) {
        acc.push(bloco);
      }
      return acc;
    }, []);
    
    // Ordenar por ordem
    blocosAgrupados.sort((a, b) => a.ordem - b.ordem);
    setBlocosUnicos(blocosAgrupados);
  }, [blocos]);

  const fetchDados = async () => {
    try {
      const [aulasData, labsData, profsData, cursosData, blocosData] = await Promise.all([
        aulaService.getAll(),
        laboratorioService.getAll(),
        professorService.getAll(),
        cursoService.getAll(),
        blocoService.getAll()
      ]);
      
      setAulas(aulasData);
      setLaboratorios(labsData);
      setProfessores(profsData);
      setCursos(cursosData);
      setBlocos(blocosData);
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    }
  };

  const getAulasPorDiaEBloco = (dia, bloco) => {
    return aulas.filter(aula => {
      // Filtros
      if (filtroLab && aula.laboratorioId?._id !== filtroLab) return false;
      if (filtroProf && aula.professorId?._id !== filtroProf) return false;
      if (filtroCurso && aula.cursoId !== filtroCurso) return false;
      
      // Verificar dia e bloco
      if (aula.diaSemana !== dia) return false;
      
      return aula.blocos?.some(aulaBloco => 
        aulaBloco.ordem === bloco.ordem && 
        aulaBloco.inicio === bloco.inicio && 
        aulaBloco.fim === bloco.fim
      );
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Consulta de Horários</h1>
        <p className="page-subtitle">Visualize a grade de horários das aulas</p>
      </div>

      <div style={{ padding: '0 1.5rem' }}>
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <FaSearch />
            <h2 className="card-title">Filtros</h2>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Laboratório:</label>
                <select
                  className="form-input"
                  value={filtroLab}
                  onChange={(e) => setFiltroLab(e.target.value)}
                >
                  <option value="">Todos os laboratórios</option>
                  {laboratorios.map((lab) => (
                    <option key={lab._id} value={lab._id}>
                      {lab.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Professor:</label>
                <select
                  className="form-input"
                  value={filtroProf}
                  onChange={(e) => setFiltroProf(e.target.value)}
                >
                  <option value="">Todos os professores</option>
                  {professores.map((prof) => (
                    <option key={prof._id} value={prof._id}>
                      {prof.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Curso:</label>
                <select
                  className="form-input"
                  value={filtroCurso}
                  onChange={(e) => setFiltroCurso(e.target.value)}
                >
                  <option value="">Todos os cursos</option>
                  {cursos.map((curso) => (
                    <option key={curso._id} value={curso._id}>
                      {curso.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="table-card">
          <div className="table-wrapper">
            <table className="table">
              <thead className="table-header">
                <tr>
                  <th style={{ minWidth: '120px' }}>Horário</th>
                  {diasSemana.map(dia => (
                    <th key={dia} style={{ minWidth: '200px' }}>{dia}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {blocosUnicos.map((bloco) => (
                  <tr key={bloco._id}>
                    <td style={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                      {bloco.inicio} - {bloco.fim}
                    </td>
                    {diasSemana.map(dia => {
                      const aulasNoCelula = getAulasPorDiaEBloco(dia, bloco);
                      return (
                        <td key={dia} style={{ verticalAlign: 'top', padding: '0.5rem' }}>
                          {aulasNoCelula.map((aula, index) => (
                            <div 
                              key={aula._id} 
                              style={{ 
                                backgroundColor: '#e3f2fd',
                                border: '1px solid #1e90ff',
                                borderRadius: '5px',
                                padding: '0.5rem',
                                marginBottom: index < aulasNoCelula.length - 1 ? '0.5rem' : '0',
                                fontSize: '0.85rem'
                              }}
                            >
                              <div style={{ fontWeight: 'bold', color: '#1565c0' }}>
                                {aula.disciplinaId?.nome || 'Disciplina não encontrada'}
                              </div>
                              <div style={{ color: '#424242' }}>
                                Prof: {aula.professorId?.nome || 'N/A'}
                              </div>
                              <div style={{ color: '#424242' }}>
                                Lab: {aula.laboratorioId?.nome || 'N/A'}
                              </div>
                              <div style={{ color: '#666', fontSize: '0.75rem' }}>
                                {aula.semestre}
                              </div>
                            </div>
                          ))}
                        </td>
                      );
                    })}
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

export default ConsultaHorarioPage;