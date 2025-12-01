// src/pages/Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { api } from '../api';

export default function Register() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '', 
    senha: '', 
    confirmacao: '', 
    nome: '', 
    cpf: '', 
    nascimento: '', 
    telefone: '', 
    estadoCivl: 'Solteiro', 
    escolaridade: 'segGrauCompleto' // Valor padrão compatível com Enum
  });
  
  const [feedback, setFeedback] = useState({ message: '', type: '' });

  // Funções de formatação (Máscaras)
  const formatCpf = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  const formatPhone = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === 'cpf') newValue = formatCpf(value);
    if (name === 'telefone') newValue = formatPhone(value);

    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const clearForm = () => {
    setFormData({
      email: '', senha: '', confirmacao: '', nome: '', 
      cpf: '', nascimento: '', telefone: '', 
      estadoCivl: 'Solteiro', escolaridade: 'segGrauCompleto'
    });
    setFeedback({ message: '', type: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ message: 'Processando...', type: 'info' });

    // Validações básicas (Backend fará as complexas)
    if (formData.senha !== formData.confirmacao) {
      setFeedback({ message: 'A confirmação de senha não confere.', type: 'error' });
      return;
    }

    try {
        // Remove pontuação do CPF e Telefone para enviar limpo (se necessário) ou envia formatado
        // Seu UserMapper parece aceitar String, então enviaremos limpo só números para evitar problemas
        const cpfClean = formData.cpf.replace(/\D/g, ''); 
        
        const payload = {
            email: formData.email,
            senha: formData.senha,
            senha2: formData.confirmacao,
            nomeCompleto: formData.nome,
            CPF: cpfClean, 
            dt_nascimento: formData.nascimento,
            celular: formData.telefone.replace(/\D/g, ''),
            estadoCivl: formData.estadoCivl,
            escolaridade: formData.escolaridade
        };

        await api.register(payload);
        
        setFeedback({ message: 'Cadastro realizado com sucesso! Redirecionando...', type: 'success' });
        setTimeout(() => navigate('/login'), 2000);
        
    } catch (err) {
        setFeedback({ message: err.message || 'Erro ao realizar cadastro.', type: 'error' });
    }
  };

  // Aplica classe específica no body para manter estilo do fundo (opcional, ou via CSS global)
  // Como estamos em React SPA, melhor manter o CSS na classe container.

  return (
    <>
      <Header isLoggedIn={false} />
      <main style={{ marginTop: '3rem' }}>
        <section className="register-hero" style={{ background: 'none', boxShadow: 'none', padding: 0 }}>
          <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 2.9rem)', textShadow: '0 4px 18px rgba(30, 77, 107, 0.18)', color: 'var(--primary-color)' }}>
            Cadastro de clientes
          </h1>
          <p style={{ color: '#1f3d52', fontSize: '1.05rem', maxWidth: '56ch', lineHeight: 1.75 }}>
            Preencha os dados com tranquilidade para liberar o painel inteligente da NiHaoSheets.
            As informações sensíveis ficam protegidas e ajudam nossa equipe a personalizar suas automações.
          </p>
        </section>

        <section className="card register-card">
          <form onSubmit={handleSubmit}>
            {/* Bloco 1: Credenciais */}
            <fieldset className="register-grid" style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--primary-color)', marginBottom: '0.6rem' }}>Credenciais de acesso</legend>
              
              <label>
                E-mail (login)
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  placeholder="seuemail@empresa.com" 
                  required 
                />
              </label>

              <label>
                Senha
                <input 
                  type="password" 
                  name="senha" 
                  value={formData.senha} 
                  onChange={handleChange} 
                  required 
                />
              </label>

              <label>
                Confirmação de senha
                <input 
                  type="password" 
                  name="confirmacao" 
                  value={formData.confirmacao} 
                  onChange={handleChange} 
                  required 
                />
              </label>

              <label>
                Regras de senha
                <textarea 
                  readOnly 
                  rows="5" 
                  value={'Sua senha deve ter pelo menos 6 caracteres, incluindo:\n• 1 letra maiúscula\n• 1 número\n• 1 símbolo especial (ex: @ # $ % & * ! ? / \\ | - _ + . =)\nEvite usar símbolos como ¨ { } [ ] ´ ` ~ ^ : ; < > , “ ‘.'}
                  style={{ resize: 'none', fontSize: '0.85rem' }}
                />
              </label>
            </fieldset>

            {/* Bloco 2: Informações Pessoais */}
            <fieldset className="register-grid" style={{ border: 'none', padding: 0, margin: 0, marginTop: '1.5rem' }}>
              <legend style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--primary-color)', marginBottom: '0.6rem' }}>Informações pessoais</legend>
              
              <label>
                Nome completo
                <input 
                  type="text" 
                  name="nome" 
                  value={formData.nome} 
                  onChange={handleChange} 
                  placeholder="Nome e sobrenome" 
                  required 
                />
              </label>

              <label>
                CPF
                <input 
                  type="text" 
                  name="cpf" 
                  value={formData.cpf} 
                  onChange={handleChange} 
                  placeholder="000.000.000-00" 
                  maxLength={14} 
                  required 
                />
              </label>

              <label>
                Data de nascimento
                <input 
                  type="date" 
                  name="nascimento" 
                  value={formData.nascimento} 
                  onChange={handleChange} 
                  required 
                />
              </label>

              <label>
                Telefone celular/WhatsApp (opcional)
                <input 
                  type="tel" 
                  name="telefone" 
                  value={formData.telefone} 
                  onChange={handleChange} 
                  placeholder="(11) 91234-5678" 
                  maxLength={15} 
                />
              </label>

              <fieldset className="register-civil">
                <legend>Estado civil</legend>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {['Solteiro', 'Casado', 'Divorciado', 'Viuvo'].map(status => (
                    <label key={status} style={{ flexDirection: 'row', alignItems: 'center', gap: '0.6rem', fontWeight: 500 }}>
                      <input 
                        type="radio" 
                        name="estadoCivl" 
                        value={status} 
                        checked={formData.estadoCivl === status} 
                        onChange={handleChange} 
                      /> 
                      {status === 'Viuvo' ? 'Viúvo(a)' : status + '(a)'}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label>
                Escolaridade
                <select name="escolaridade" value={formData.escolaridade} onChange={handleChange}>
                  <option value="primGrauImcompleto">1º grau incompleto</option>
                  <option value="segGrauCompleto">2º grau completo</option>
                  <option value="nivelSuperior">Nível superior</option>
                  <option value="posGraduado">Pós-graduado</option>
                </select>
              </label>
            </fieldset>

            {/* Ações */}
            <div className="register-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="submit" className="primary">Finalizar cadastro</button>
              <button type="button" className="secondary" onClick={clearForm}>Limpar</button>
              <Link to="/login" className="secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0.85rem 1.2rem', borderRadius: '14px', textDecoration: 'none', background: '#e4e7eb', color: 'var(--text-color)' }}>
                Voltar
              </Link>
            </div>
          </form>

          {feedback.message && (
             <div className={`alert ${feedback.type === 'success' ? 'success' : ''}`} style={{ marginTop: '1.2rem' }}>
               {feedback.message}
             </div>
          )}
        </section>
      </main>
    </>
  );
}