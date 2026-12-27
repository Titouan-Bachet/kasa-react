import { Link } from 'react-router'
import logo from '../assets/logo.svg'
import '../styles/Header.css'

const Header = () => {
  return (
    <header className='header'>
      <img  className='header-logo' src={logo} alt="Kasa" />
      <nav className='header-nav'>
        <Link to="/">Accueil</Link>
        <Link to="/about">A Propos</Link>
      </nav>
    </header>
  )
}

export default Header