import { Link } from 'react-router'

const Header = () => {
  return (
    <header>
      <p>Kasa</p>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/about">A Propos</Link>
      </nav>
    </header>
  )
}

export default Header