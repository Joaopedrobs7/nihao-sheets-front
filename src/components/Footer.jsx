import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-block">
          <h3>Atendimento</h3>
          <ul>
            <li><a href="mailto:suporte@nihaosheets.com">suporte@nihaosheets.com</a></li>
            <li><a href="tel:+551134567890">(11) 3456-7890</a></li>
          </ul>
        </div>
        <div className="footer-block">
          <h3>Horário</h3>
          <p>Segunda a sexta, das 9h às 18h</p>
        </div>
        <div className="footer-block">
          <h3>Segurança</h3>
          <p>Conexão segura e criptografada para proteger suas informações.</p>
        </div>
      </div>
    </footer>
  );
}