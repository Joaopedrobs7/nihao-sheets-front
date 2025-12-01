import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { api } from '../api';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    
    if (novaSenha !== confirmacao) {
      setFeedback({ message: 'A confirmação de senha não confere.', type: 'error' });
      return;
    }

    try {
      // Envia para o backend: email, senha (atual), novaSenha
      await api.changePassword({ email, senha: senhaAtual, novaSenha });
      setFeedback({ message: 'Senha alterada com sucesso!', type: 'success' });
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setFeedback({ message: err.message || 'Erro ao trocar senha', type: 'error' });
    }
  };

  return (
    <>
      <Header isLoggedIn={false} />
      <main>
        <section className="card reset-card">
          <h1>Troca de senha</h1>
          <p>Informe sua senha atual e a nova senha desejada.</p>
          
          <form onSubmit={handleReset} style={{marginTop: '1.5rem'}}>
            <label>
              Login (e-mail)
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </label>
            <label>
              Senha Atual
              <input type="password" value={senhaAtual} onChange={e => setSenhaAtual(e.target.value)} required />
            </label>
            <label>
              Nova senha
              <input type="password" value={novaSenha} onChange={e => setNovaSenha(e.target.value)} required />
            </label>
            <label>
              Confirmação de senha
              <input type="password" value={confirmacao} onChange={e => setConfirmacao(e.target.value)} required />
            </label>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="submit" className="primary">Trocar senha</button>
            </div>
          </form>
          
          {feedback.message && (
             <div className={`alert ${feedback.type === 'success' ? 'success' : ''}`} style={{marginTop: '1rem'}}>
               {feedback.message}
             </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}