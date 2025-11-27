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
  
  // Filtros
  const [filtroLab, setFiltroLab] = useState('');
  const [filtroProf, setFiltroProf] = useState('');
  const [filtroCurso, setFiltroCurso] = useState('');
  
  const [blocosUnicos, setBlocosUnicos] = useState([]);

  const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

  useEffect(() => {
    fetchDados();
  }, []);

  useEffect(() => {
    // Agrupar blocos únicos para montar a tabela (linhas)
    const blocosMap = new Map();
    
    blocos.forEach(bloco => {
      // Cria uma chave única baseada no horário
      const chaveHorario = `${bloco.inicio}-${bloco.fim}`;
      
      if (!blocosMap.has(chaveHorario)) {
        blocosMap.set(chaveHorario, bloco);
      }
    });

    // Converte de volta para array e ordena pela ordem do bloco
    const blocosOrdenados = Array.from(blocosMap.values()).sort((a, b) => a.ordem - b.ordem);
    setBlocosUnicos(blocosOrdenados);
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

  const getAulasPorDiaEBloco = (dia, blocoLinha) => {
    return aulas.filter(aula => {
      // 1. Filtros (Convertendo para string para garantir comparação correta)
      if (filtroLab) {
        const aulaLabId = typeof aula.laboratorioId === 'object' ? aula.laboratorioId?._id : aula.laboratorioId;
        if (String(aulaLabId) !== filtroLab) return false;
      }
      if (filtroProf) {
        const aulaProfId = typeof aula.professorId === 'object' ? aula.professorId?._id : aula.professorId;
        if (String(aulaProfId) !== filtroProf) return false;
      }
      if (filtroCurso) {
        const aulaCursoId = typeof aula.cursoId === 'object' ? aula.cursoId?._id : aula.cursoId;
        if (String(aulaCursoId) !== filtroCurso) return false;
      }
      
      // 2. Verificação do Dia da Semana
      if (aula.diaSemana !== dia) return false;
      
      // 3. Verificação do Horário (AQUI ESTAVA O PROBLEMA)
      // Compara se o horário da aula bate com o horário da linha da tabela
      // em vez de comparar IDs de blocos.
      const temHorarioCompativel = aula.blocos?.some(aulaBloco => {
        // Se estiver populado (objeto), usa inicio/fim. Se não, não temos como saber o horário.
        if (typeof aulaBloco === 'object') {
            return aulaBloco.inicio === blocoLinha.inicio && aulaBloco.fim === blocoLinha.fim;
        }
        return false;
      });

      return temHorarioCompativel;
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Consulta de Horários</h1>
        <p className="page-subtitle">Visualize a grade de horários das aulas</p>
      </div>

      <div style={{ padding: '0 1.5rem' }}>
        {/* Card de Filtros */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <FaSearch />
            <h2 className="card-title">Filtros</h2>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              
              {/* Filtro Laboratório */}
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

              {/* Filtro Professor */}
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

              {/* Filtro Curso */}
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

        {/* Tabela de Horários */}
        <div className="table-card">
          <div className="table-wrapper">
            <table className="table" style={{ minWidth: '1000px' }}>
              <thead className="table-header">
                <tr>
                  <th style={{ width: '120px', textAlign: 'center' }}>Horário</th>
                  {diasSemana.map(dia => (
                    <th key={dia} style={{ textAlign: 'center' }}>{dia}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {blocosUnicos.length > 0 ? (
                  blocosUnicos.map((bloco) => (
                    <tr key={bloco._id}>
                      {/* Coluna do Horário */}
                      <td style={{ fontWeight: 'bold', backgroundColor: '#f8f9fa', textAlign: 'center', verticalAlign: 'middle' }}>
                        {bloco.inicio} - {bloco.fim}
                        <div style={{ fontSize: '0.75rem', color: '#666', fontWeight: 'normal' }}>
                          {bloco.turno}
                        </div>
                      </td>

                      {/* Colunas dos Dias */}
                      {diasSemana.map(dia => {
                        const aulasNoCelula = getAulasPorDiaEBloco(dia, bloco);
                        return (
                          <td key={dia} style={{ verticalAlign: 'top', padding: '8px', height: '100px' }}>
                            {aulasNoCelula.map((aula) => (
                              <div 
                                key={aula._id} 
                                style={{ 
                                  backgroundColor: '#e3f2fd',
                                  borderLeft: '4px solid #1e90ff',
                                  borderRadius: '4px',
                                  padding: '8px',
                                  marginBottom: '8px',
                                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                  fontSize: '0.85rem'
                                }}
                              >
                                <div style={{ fontWeight: 'bold', color: '#1565c0', marginBottom: '2px' }}>
                                  {aula.disciplinaId?.nome || 'Disciplina N/A'}
                                </div>
                                <div style={{ marginBottom: '2px' }}>
                                  👨‍🏫 {aula.professorId?.nome || 'Prof. N/A'}
                                </div>
                                <div style={{ marginBottom: '2px' }}>
                                  🧪 {aula.laboratorioId?.nome || 'Lab N/A'}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#757575', borderTop: '1px solid #bbdefb', paddingTop: '4px', marginTop: '4px' }}>
                                  {aula.cursoId?.nome} • Sem: {aula.semestre}
                                </div>
                              </div>
                            ))}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                      Nenhum bloco de horário cadastrado. Cadastre blocos para visualizar a grade.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsultaHorarioPage;