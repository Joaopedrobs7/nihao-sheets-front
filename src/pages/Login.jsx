import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer'; // Assumindo que criou igual ao Header
import { api } from '../api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setFeedback({ message: 'Processando...', type: 'info' });
    
    try {
      const response = await api.login({ email, senha });
      // Se o backend retornou sucesso
      localStorage.setItem('user_email', email); // Guarda sessão
      setFeedback({ message: 'Login realizado!', type: 'success' });
      setTimeout(() => navigate('/services'), 1000);
    } catch (error) {
      setFeedback({ message: error.message || 'Credenciais inválidas', type: 'error' });
    }
  };

  return (
    <>
      <Header isLoggedIn={false} />
      <main>
        <section className="card login-card">
          <h1>Login de clientes</h1>
          <form onSubmit={handleLogin}>
            <label>
              E-mail
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </label>
            <label>
              Senha
              <input 
                type="password" 
                value={senha} 
                onChange={(e) => setSenha(e.target.value)} 
                required 
              />
            </label>
            <button type="submit" className="primary">Entrar</button>
          </form>
          
          {feedback.message && (
            <div className={`alert ${feedback.type === 'success' ? 'success' : ''}`} style={{marginTop: '1rem'}}>
              {feedback.message}
            </div>
          )}
          
          <div style={{marginTop: '1rem'}}>
            <Link to="/reset-password">Esqueci minha senha</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}