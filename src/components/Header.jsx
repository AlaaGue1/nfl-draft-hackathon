import './Header.css'
import logo from '../../public/logo.png';

export default function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <img src={logo} alt="Logo" className="logo-img"/>
      </div>
      <h1 className="header-title">NFL Draft Prospects 2026</h1>
    </header>
  )
}