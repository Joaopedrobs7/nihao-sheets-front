import { Link, useNavigate } from 'react-router-dom';

export default function Header({ isLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user_email');
    navigate('/login');
  };

  return (
    <header>
      <div className="header-content">
        <div className="brand">
          <img src="https://i.imgur.com/qXqrUkV.png" alt="Logotipo" />
          <div className="brand-text">
            <span className="brand-name">NiHaoSheets</span>
            <span className="brand-tagline">React Version</span>
          </div>
        </div>
        <nav>
          <ul>
            <li><Link to="/">Início</Link></li>
            {!isLoggedIn && <li><Link to="/login">Login</Link></li>}
            {!isLoggedIn && <li><Link to="/register">Cadastro</Link></li>}
            {isLoggedIn && (
              <>
                <li><Link to="/services">Meus Serviços</Link></li>
                 <li><Link to="/novo-servico">Cadastrar Serviço (Admin)</Link></li>
                <li><button onClick={handleLogout} className="button-primary" style={{background:'#d64550', color:'#fff'}}>Sair</button></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}