import logoWhite from '../assets/logo_white.svg'
import '../styles/Footer.css'

const Footer = () => {
    return (
        <footer className='footer'>
            <img className='footer-logo' src={logoWhite} alt="Kasa" />
            <p className="footer-text">© 2020 Kasa. All rights reserved</p>
        </footer>
    )
}

export default Footer