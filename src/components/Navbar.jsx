import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css';

// "For Members" sub menu. To add or change an item, edit only this list.
const MEMBER_LINKS = [
  { label: 'PR Access', url: 'https://leosofuop.github.io/Share/User/Submit.html' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isTeamDropdownOpen, setIsTeamDropdownOpen] = useState(false)
  const [isMembersOpen, setIsMembersOpen] = useState(false)
  const location = useLocation()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    // Scroll to top when navigating to a new page
    window.scrollTo(0, 0)
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  const toggleTeamDropdown = () => {
    setIsTeamDropdownOpen(!isTeamDropdownOpen)
  }

  const closeTeamDropdown = () => {
    setIsTeamDropdownOpen(false)
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <img src="/Leo_UoP.png" alt="Leo Logo" className="nav-logo" />
          <span className="nav-title">Leo club of University of Peradeniya</span>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} onClick={closeMenu}>About</Link>
          <Link to="/projects" className={`nav-link ${isActive('/projects') ? 'active' : ''}`} onClick={closeMenu}>Projects</Link>
          <Link to="/research" className={`nav-link ${isActive('/research') ? 'active' : ''}`} onClick={closeMenu}>Research</Link>
          <Link to="/blog" className={`nav-link ${isActive('/blog') ? 'active' : ''}`} onClick={closeMenu}>Blog</Link>
          
          {/* Team Dropdown */}
          <div className="nav-dropdown" onMouseLeave={closeTeamDropdown}>
            <button 
              className={`nav-link dropdown-toggle ${isActive('/team') || isActive('/team/executive') || isActive('/team/avenue-directors') ? 'active' : ''}`} 
              onMouseEnter={toggleTeamDropdown}
              onClick={toggleTeamDropdown}
            >
              Team
              <span className="dropdown-arrow">▼</span>
            </button>
            {isTeamDropdownOpen && (
              <div className="dropdown-menu">
                <Link 
                  to="/team/executive" 
                  className="dropdown-item" 
                  onClick={() => { closeMenu(); closeTeamDropdown(); window.scrollTo(0, 0); }}
                >
                  Executive Board
                </Link>
                <Link 
                  to="/team/avenue-directors" 
                  className="dropdown-item" 
                  onClick={() => { closeMenu(); closeTeamDropdown(); window.scrollTo(0, 0); }}
                >
                  Avenue Directors
                </Link>
              </div>
            )}
          </div>
          
          <Link to="/gallery" className={`nav-link ${isActive('/gallery') ? 'active' : ''}`} onClick={closeMenu}>Gallery</Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={closeMenu}>Contact</Link>
          {/* For Members Dropdown */}
          <div className="nav-dropdown" onMouseLeave={() => setIsMembersOpen(false)}>
            <button
              className="nav-link dropdown-toggle"
              onClick={() => setIsMembersOpen(!isMembersOpen)}
              aria-expanded={isMembersOpen}
            >
              For Members
              <span className="dropdown-arrow">▼</span>
            </button>
            {isMembersOpen && (
              <div className="dropdown-menu">
                {MEMBER_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dropdown-item"
                    onClick={() => { setIsMenuOpen(false); setIsMembersOpen(false); }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <button className="nav-cta-button" onClick={() => window.open('https://forms.gle/VZokFgZajSyLVbyd8', '_blank')}>
  Join Us
</button>
        </div>
        
        <div className="nav-toggle" onClick={toggleMenu}>
          <span className={`bar ${isMenuOpen ? 'bar1' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'bar2' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'bar3' : ''}`}></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
