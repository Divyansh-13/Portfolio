'use client'

import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.15 }
    )

    reveals.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Passionate AI Developer</h2>
        </div>

        <div className="about-content">
          {/* About Text */}
          <div className="about-text reveal">
            <p className="about-intro">
              I am a{' '}
              <span className="highlight">
                B.Tech Computer Science (AI & ML) student
              </span>{' '}
              with a strong foundation in Machine Learning, Data Structures,
              Algorithms, and software engineering, focused on building{' '}
              <span className="highlight">
                practical, scalable AI-driven applications
              </span>.
            </p>

            <p>
              I have hands-on experience developing{' '}
              <span className="highlight">
                Generative AI and Retrieval-Augmented Generation (RAG) systems
              </span>
              , including multi-user document question-answering platforms built
              with LangChain, vector databases, and modern LLM APIs. My work
              emphasizes efficient context retrieval, secure session handling,
              and production-ready full-stack integration.
            </p>

            <p>
              My technical skill set spans the full ML pipeline from data analysis
              and deep learning model development using{' '}
              <span className="highlight">CNNs and transfer learning</span>{' '}
              to deployment on cloud platforms like{' '}
              <span className="highlight">
                AWS, Firebase, and Vercel
              </span>
              . With a strong interest in Machine Learning, Computer Vision, and
              applied AI domains such as{' '}
              <span className="highlight">
                Precision Agriculture and AI-powered Education
              </span>
              , I aim to build accessible, high-impact AI solutions.
            </p>
          </div>

          {/* Current Focus Card */}
          <div className="about-card glass-card reveal delay-2">
            <div className="card-icon">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>

            <h3>Current Focus</h3>

            <ul className="focus-list">
              <li>Production RAG Systems</li>
              <li>LLM Fine-tuning &amp; Optimization</li>
              <li>Computer Vision</li>
              <li>Full-stack AI Deployment</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
