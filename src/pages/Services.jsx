import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { api } from '../api';

export default function Services() {
  const [catalogoServicos, setCatalogoServicos] = useState([]); // Vem do Backend
  const [minhasSolicitacoes, setMinhasSolicitacoes] = useState([]); // Vem do Backend
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [msg, setMsg] = useState('');
  
  const userEmail = localStorage.getItem('user_email');

  // 1. Carregar dados ao montar o componente
  useEffect(() => {
    if (!userEmail) return;

    // Busca serviços disponíveis
    api.getServices()
      .then(data => setCatalogoServicos(data))
      .catch(err => console.error(err));

    // Busca solicitações do usuário
    api.getUserRequests(userEmail)
      .then(data => setMinhasSolicitacoes(data)) // Backend retorna lista de ServicoTiModel
      .catch(err => console.error(err));
  }, [userEmail]);

  // 2. Adicionar serviço à lista local (estado)
  const handleAddService = (e) => {
    e.preventDefault();
    const serviceToAdd = catalogoServicos.find(s => s.id === parseInt(selectedServiceId));
    if (!serviceToAdd) return;

    // Adiciona ao array local de solicitações
    setMinhasSolicitacoes([...minhasSolicitacoes, serviceToAdd]);
  };

  // 3. Remover serviço da lista local
  const handleRemove = (indexToRemove) => {
    const newList = minhasSolicitacoes.filter((_, index) => index !== indexToRemove);
    setMinhasSolicitacoes(newList);
  };

  // 4. Enviar atualização para o Backend (Botão "Atualizar")
  const handleUpdateRequests = async () => {
    try {
        const ids = minhasSolicitacoes.map(s => s.id);
        await api.updateUserRequests(userEmail, ids);
        setMsg("Solicitações atualizadas com sucesso no servidor!");
    } catch (err) {
        setMsg("Erro ao atualizar: " + err.message);
    }
  };

  return (
    <>
      <Header isLoggedIn={true} />
      <main>
        <section className="card">
            <h1>Nova Solicitação</h1>
            <form onSubmit={handleAddService}>
                <label>Selecione o Serviço (Carregado do DB):
                    <select 
                        value={selectedServiceId} 
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                    >
                        <option value="">Selecione...</option>
                        {catalogoServicos.map(servico => (
                            <option key={servico.id} value={servico.id}>
                                {servico.descricao} (ID: {servico.id})
                            </option>
                        ))}
                    </select>
                </label>
                <button type="submit" className="primary">Adicionar à Lista</button>
            </form>
        </section>

        <section className="card">
            <h2>Minhas Solicitações (Carrinho)</h2>
            <table className="services-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Descrição</th>
                        <th>Ação</th>
                    </tr>
                </thead>
                <tbody>
                    {minhasSolicitacoes.map((item, index) => (
                        <tr key={index}> {/* Usando index pois pode haver duplicatas de serviço */}
                            <td>{item.id}</td>
                            <td>{item.descricao}</td>
                            <td>
                                <button className="danger" onClick={() => handleRemove(index)}>
                                    Remover
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div style={{marginTop: '1rem'}}>
                <button onClick={handleUpdateRequests} className="primary">
                    Salvar/Atualizar Solicitações
                </button>
            </div>
            {msg && <p className="alert success">{msg}</p>}
        </section>
      </main>
    </>
  );
}