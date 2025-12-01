// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  // Verifica se o usuário está logado para controlar o botão da Área do Cliente
  const isLoggedIn = !!localStorage.getItem('user_email');

  return (
    <>
      <Header isLoggedIn={isLoggedIn} />
      
      <main>
        {/* Seção Hero */}
        <section className="hero">
          <div>
            <h1>Automação personalizada para transformar a sua gestão de dados</h1>
            <p className="highlight">
              Somos especialistas em criar experiências sob medida em Microsoft Excel e Google Sheets usando VBA e Apps Script. Nosso objetivo é
              impulsionar sua operação com automações confiáveis, dashboards intuitivos e integrações inteligentes.
            </p>
            <div style={{ marginTop: '1.8rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link className="button-primary" to="/login" style={{ textDecoration: 'none', padding: '0.85rem 1.6rem', borderRadius: '14px' }}>
                Acessar área do cliente
              </Link>
              <Link className="button-primary" to="/register" style={{ textDecoration: 'none', background: 'var(--accent-color)', color: '#fff', padding: '0.85rem 1.6rem', borderRadius: '14px' }}>
                Quero ser cliente
              </Link>
            </div>
          </div>
          <img src="https://i.imgur.com/J5MtRIz.png" alt="Equipe colaborando com planilhas" />
        </section>
        
        {/* Seção Quem Somos */}
        <section>
          <h2>Quem somos</h2>
          <p>
            A NiHaoSheets nasceu da união de dois especialistas em dados apaixonados por automatizar rotinas e revelar insights estratégicos.
            Atuamos há mais de 10 anos desenvolvendo projetos de tecnologia para empresas que precisam ir além das planilhas tradicionais. Combinamos
            processos sólidos e criatividade para entregar soluções completas, do diagnóstico ao acompanhamento contínuo.
          </p>
        </section>

        {/* Seção História (Restaurada) */}
        <section>
          <h2>Conheça nossa história</h2>
          <div className="card" style={{ background: 'linear-gradient(160deg, rgba(30, 77, 107, 0.08), rgba(0, 168, 150, 0.1))' }}>
            <p>
              Fundada em 2013, a NiHaoSheets começou ajudando pequenas empresas a organizar suas rotinas no Excel. Em pouco tempo passamos a atender
              indústrias, redes varejistas e startups que buscavam escalabilidade. Hoje, combinamos desenvolvimento em VBA, Apps Script e integrações
              com APIs para criar ecossistemas completos de dados que conectam planilhas a CRMs, ERPs e soluções personalizadas.
            </p>
          </div>
        </section>

        {/* Seção Vídeo (Restaurada) */}
        <section>
          <h2>Vídeo institucional</h2>
          <div className="card" style={{ padding: '1rem' }}>
            <div className="video-wrapper" style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '16px' }}>
              <iframe
                src="https://www.youtube.com/embed/_mZhh8esjVs?si=L8PGGAIZUGp-teJS"
                title="Conheça a NiHaoSheets"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '16px' }}
              ></iframe>
            </div>
          </div>
        </section>

        {/* Seção Galeria (Restaurada) */}
        <section>
          <h2>Galeria NiHaoSheets</h2>
          <div className="gallery" aria-label="Galeria de imagens da equipe e instalações">
            <img src="https://i.imgur.com/BQv0UtS.png" alt="Profissional analisando planilhas" />
            <img src="https://i.imgur.com/O7mFXF1.png" alt="Equipe reunida em reunião" />
            <img src="https://i.imgur.com/JXRcTGG.png" alt="Detalhes da estação de trabalho" />
            <img src="https://i.imgur.com/Kz1YTQe.png" alt="Profissionais trabalhando em laptops" />
          </div>
        </section>

        {/* Seção Serviços */}
        <section>
          <h2>Principais serviços</h2>
          <div className="services-grid">
            <article className="service-card">
              <h3>Automação VBA sob medida</h3>
              <p>
                Desenvolvimento de macros inteligentes com interface amigável, consolidação de dados, tratamento de grandes volumes e integração com
                banco de dados corporativo.
              </p>
            </article>
            <article className="service-card">
              <h3>Apps Script para Google Sheets</h3>
              <p>
                Criação de add-ons, gatilhos automáticos, envio de notificações e conexão com APIs para tornar suas planilhas colaborativas e sempre
                atualizadas.
              </p>
            </article>
            <article className="service-card">
              <h3>Dashboards e Data Storytelling</h3>
              <p>
                Storyboards gerenciais, indicadores em tempo real e construção de painéis responsivos com foco em tomada de decisão rápida e assertiva.
              </p>
            </article>
            <article className="service-card">
              <h3>Treinamentos e suporte VIP</h3>
              <p>
                Capacitação de equipes, trilhas personalizadas de conhecimento e suporte contínuo para evoluir suas operações com autonomia.
              </p>
            </article>
          </div>
        </section>

        {/* Seção Fundadores (Restaurada) */}
        <section>
          <h2>Nossos fundadores</h2>
          <div className="table-scroll">
            <table className="founders-table">
              <thead>
                <tr>
                  <th>Cargo</th>
                  <th>Nome</th>
                  <th>Resumo profissional</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CEO &amp; Co-fundador</td>
                  <td>Erick "Aspas" Santos</td>
                  <td>Engenheiro de produção com MBA em Data Analytics, lidera projetos de automação há 12 anos.</td>
                </tr>
                <tr>
                  <td>CTO &amp; Co-fundador</td>
                  <td>Fallen Toledo</td>
                  <td>Especialista em VBA e integrações com ERPs, responsável pela arquitetura das soluções NiHaoSheets.</td>
                </tr>
                <tr>
                  <td>COO &amp; Co-fundador</td>
                  <td>Diego Peter</td>
                  <td>Analista de dados com foco em BI e storytelling, coordena squads ágeis e a jornada do cliente.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}