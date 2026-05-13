import "./Header.css";

import Button from "../Button/Button";

function Header() {
  function entrarSistema() {
    alert("Você entrou no sistema");
  }

  return (
    <header className="header">
      <h2>TechConnect</h2>

      <nav>
        <ul className="menu">
          <li>Home</li>
          <li>Serviços</li>
          <li>Contato</li>
        </ul>
      </nav>

      <Button
        texto="Entrar"
        acao={entrarSistema}
        classe="btn-entrar"
      />
    </header>
  );
}

export default Header;