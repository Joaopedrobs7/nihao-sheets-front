import { useState } from 'react';
import Header from '../components/Header';
import { api } from '../api';

export default function CreateService() {
  const [descricao, setDescricao] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validação React (Obrigatoriedade)
    if (!descricao.trim()) {
        setFeedback('A descrição do serviço é obrigatória.');
        return;
    }

    try {
        await api.createService(descricao);
        setFeedback('Serviço cadastrado com sucesso!');
        setDescricao(''); // Limpa form
    } catch (err) {
        setFeedback('Erro: ' + err.message);
    }
  };

  return (
    <>
      <Header isLoggedIn={true} />
      <main>
        <section className="card">
            <h1>Cadastrar Novo Serviço de TI</h1>
            <p>Preencha os dados abaixo para disponibilizar um novo serviço no catálogo.</p>
            
            <form onSubmit={handleSubmit} style={{marginTop: '1rem'}}>
                <label>
                    Descrição do Serviço *
                    <input 
                        type="text" 
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        placeholder="Ex: Consultoria Power BI Avançada"
                    />
                </label>
                
                <button type="submit" className="primary">Cadastrar</button>
            </form>

            {feedback && <div className="alert" style={{marginTop: '1rem'}}>{feedback}</div>}
        </section>
      </main>
    </>
  );
}