import { NavLink, Outlet } from 'react-router';

export default function MainLayout() {
  return (
    <div>
      <header className="header">
        <nav className="nav">
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
