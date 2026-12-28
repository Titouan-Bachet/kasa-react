import { NavLink } from 'react-router'
import logo from '../assets/logo.svg'
import '../styles/Header.css'

const Header = () => {
  return (
    <header className='header'>
      <img  className='header-logo' src={logo} alt="Kasa" />
      <nav className='header-nav'>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/about">A Propos</NavLink>
      </nav>
    </header>
  )
}

export default Header