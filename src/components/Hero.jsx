'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const titleRef = useRef(null)

  useEffect(() => {
    const titles = [
      'AI Developer ',
      'ML Engineer ',
      'Deep Learning Enthusiast ',
      'Python Developer ',
      'GenAI Specialist '
    ]

    let i = 0, j = 0, deleting = false

    function type() {
      const current = titles[i]
      titleRef.current.textContent = current.substring(0, j) + '\u00A0';
      j += deleting ? -1 : 1

      if (!deleting && j === current.length) {
        deleting = true
        setTimeout(type, 2000)
        return
      }

      if (deleting && j === 0) {
        deleting = false
        i = (i + 1) % titles.length
      }

      setTimeout(type, deleting ? 50 : 100)
    }

    setTimeout(type, 1500)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting animate-fade-up">Hello, I'm</p>

          <h1 className="hero-name animate-fade-up delay-1">
            Divyansh Sharma
          </h1>

          <div className="hero-title-wrapper animate-fade-up delay-2">
            <span className="hero-title-container">
              <span ref={titleRef} className="hero-title"></span>
            </span>
            <span className="cursor">|</span>
          </div>

          <p className="hero-description animate-fade-up delay-3">
            Architecting intelligent systems through advanced Machine Learning,
            Generative AI, and RAG architectures to solve complex business challenges.
          </p>

          <div className="hero-buttons animate-fade-up delay-4">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
            <a
              href="/Divyansh_Resume.pdf"
              download
              className="btn btn-secondary"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-visual animate-fade-left delay-2">
          <div className="hero-image-container">
            <div className="hero-blob"></div>
            <div className="hero-profile">
              <img
                src="/media/self_image.jpg"
                alt="Divyansh Sharma"
                className="profile-image"
              />
            </div>
            {/* Floating badge over the picture */}
            <div className="floating-badge badge-1">
            <span role="img" aria-label="Python">🐍</span> Python
            </div>
            <div className="floating-badge badge-2">
            <span>👁️</span> Computer Vision
            </div>

            <div className="floating-badge badge-3">
            <span>🤖</span> AI / ML
            </div>

            <div className="floating-badge badge-4">
            <span>🧠</span> Deep Learning
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
