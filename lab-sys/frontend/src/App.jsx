import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { FaBuilding, FaGraduationCap, FaChalkboardTeacher, FaBook, FaFlask, FaClock, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import InstituicaoPage from './pages/InstituicaoPage';
import CursoPage from './pages/CursoPage';
import ProfessorPage from './pages/ProfessorPage';
import DisciplinaPage from './pages/DisciplinaPage';
import LaboratorioPage from './pages/LaboratorioPage';
import BlocoPage from './pages/BlocoPage';
import AlocacaoPage from './pages/AlocacaoPage';
import ConsultaHorarioPage from './pages/ConsultaHorarioPage';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="sidebar">
          <ul className="sidebar-nav">
            <li>
              <NavLink to="/instituicoes" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaBuilding />
                Instituições
              </NavLink>
            </li>
            <li>
              <NavLink to="/cursos" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaGraduationCap />
                Cursos
              </NavLink>
            </li>
            <li>
              <NavLink to="/professores" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaChalkboardTeacher />
                Professores
              </NavLink>
            </li>
            <li>
              <NavLink to="/disciplinas" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaBook />
                Disciplinas
              </NavLink>
            </li>
            <li>
              <NavLink to="/laboratorios" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaFlask />
                Laboratórios
              </NavLink>
            </li>
            <li>
              <NavLink to="/blocos" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaClock />
                Blocos
              </NavLink>
            </li>
            <li>
              <NavLink to="/alocacao" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaCalendarAlt />
                Alocação
              </NavLink>
            </li>
            <li>
              <NavLink to="/consulta" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaSearch />
                Consulta Horário
              </NavLink>
            </li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<InstituicaoPage />} />
            <Route path="/instituicoes" element={<InstituicaoPage />} />
            <Route path="/cursos" element={<CursoPage />} />
            <Route path="/professores" element={<ProfessorPage />} />
            <Route path="/disciplinas" element={<DisciplinaPage />} />
            <Route path="/laboratorios" element={<LaboratorioPage />} />
            <Route path="/blocos" element={<BlocoPage />} />
            <Route path="/alocacao" element={<AlocacaoPage />} />
            <Route path="/consulta" element={<ConsultaHorarioPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;