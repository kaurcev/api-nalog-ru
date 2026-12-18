import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <div className="header-inner">
        <Link to="/">
          <div className="brand">
            <span className="brand-title">API ФНС</span>
            <span className="brand-sub">Реестр сведений ЕГРЮЛ и ЕГРИП</span>
          </div>
        </Link>
        <nav>
          <Link to="/">Поиск</Link>
          <Link to="/docs">Документация</Link>
          <a href="https://kaurcev.dev" target="_blank" rel="noreferrer">
            Разработчик
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
