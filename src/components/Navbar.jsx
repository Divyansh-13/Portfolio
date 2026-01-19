'use client'

import { useEffect, useState, useRef } from 'react'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)
  const isNavigating = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Active section detection - skip if currently navigating
      if (!isNavigating.current) {
        const sections = ['home', 'about', 'education', 'projects', 'skills', 'contact']
        const scrollPosition = currentScrollY + 100

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = document.getElementById(sections[i])
          if (section) {
            const sectionTop = section.offsetTop
            if (scrollPosition >= sectionTop) {
              setActiveSection(sections[i])
              break
            }
          }
        }
      }

      // Scrolled state for styling
      setScrolled(currentScrollY > 50)

      // Hide/show navbar based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHidden(true) // Scrolling down
      } else if (currentScrollY < lastScrollY.current) {
        setHidden(false) // Scrolling up
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Call once to set initial state

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    isNavigating.current = true
    setActiveSection(sectionId)
    
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }

    // Reset navigation flag after scroll completes
    setTimeout(() => {
      isNavigating.current = false
    }, 1000)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${hidden ? 'hidden' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="nav-logo">
          <span className="logo-text">DS</span>
        </a>

        <button className="nav-toggle" id="nav-toggle">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className="nav-menu" id="nav-menu">
          <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a></li>
          <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')} className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About</a></li>
          <li><a href="#education" onClick={(e) => handleNavClick(e, 'education')} className={`nav-link ${activeSection === 'education' ? 'active' : ''}`}>Education</a></li>
          <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projects</a></li>
          <li><a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>Skills</a></li>
          <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}
