'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const container = containerRef.current

    if (!track || !container) return

    // Calculate how much to scroll horizontally
    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth
      return -(trackWidth - window.innerWidth)
    }

    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => `+=${track.scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        markers: false // Set to true for debugging
      }
    })

    // Refresh on resize
    const handleResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', handleResize)

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="projects-horizontal">
      <div className="projects-intro-horizontal">
        <span className="section-label">MY WORK</span>
        <h2 className="section-heading">Projects.</h2>
        <p className="section-desc">
          Working on real-world problems, I have been implementing data driven
          solutions across various domains. From predictive analytics to
          Machine and Deep Learning models, here are some projects with my
          implementation:
        </p>
      </div>

      <div ref={containerRef} className="projects-track-container">
        <div ref={trackRef} className="projects-track">
        {/* ---------------- PROJECT 1 ---------------- */}
        <div className="project-card-horizontal project-card-LearnGenie">
          <div className="card-image">
            <img src="/media/LearnGenie.png" alt="LearnGenie AI Tutor" />
          </div>

          <div className="card-content-v2">
            <h3 className="card-title-v2">LearnGenie AI Tutor</h3>
            <span className="card-domain">EdTech & AI</span>

            <p className="card-desc-v2">
              Built a real-time AI voice tutor for kids using Next.js and Google's AI
              stack. Implemented gamified voice conversations, roleplay scenarios, and
              smart feedback with multilingual support.
            </p>

            <div className="card-tags-v2">
              <span>#NextJS</span><span>#GoogleAI</span><span>#VoiceAI</span>
              <span>#TypeScript</span><span>#Gamification</span>
            </div>

            <a
              href="https://learn-genie-ai-tutor.vercel.app/"
              target="_blank"
              className="project-link-btn"
            >
              View Live
            </a>
          </div>
        </div>

        {/* ---------------- PROJECT 2 ---------------- */}
        <div className="project-card-horizontal project-card-tournament-calendar">
          <div className="card-image">
            <img src="/media/tournament_calendar.png" alt="Tournament Calendar" />
          </div>

          <div className="card-content-v2">
            <h3 className="card-title-v2">Tournament Calendar</h3>
            <span className="card-domain">Sports & AI Aggregation</span>

            <p className="card-desc-v2">
              Developed an AI-powered sports event aggregator using Google's Gemini AI
              to discover tournaments from local to international levels.
            </p>

            <div className="card-tags-v2">
              <span>#GeminiAI</span><span>#Python</span>
              <span>#HTML</span><span>#EventAggregation</span>
            </div>

            <a
              href="https://tournament-calendar.onrender.com/"
              target="_blank"
              className="project-link-btn"
            >
              View Live
            </a>
          </div>
        </div>

        {/* ---------------- PROJECT 3 ---------------- */}
        <div className="project-card-horizontal">
          <div className="card-image">
            <img src="/media/Movie_recommender.png" alt="Movie Recommender" />
          </div>

          <div className="card-content-v2">
            <h3 className="card-title-v2">Movie Recommender System</h3>
            <span className="card-domain">Content-Based Filtering</span>

            <p className="card-desc-v2">
              Engineered a content-based recommendation engine using TMDB dataset with
              a Streamlit UI for seamless discovery.
            </p>

            <div className="card-tags-v2">
              <span>#MachineLearning</span><span>#Streamlit</span>
              <span>#Python</span><span>#TMDB</span>
            </div>

            <a
              href="https://movieflixx.streamlit.app/"
              target="_blank"
              className="project-link-btn"
            >
              View Live
            </a>
          </div>
        </div>

        {/* ---------------- PROJECT 4 ---------------- */}
        <div className="project-card-horizontal project-card-leafcare">
          <div className="card-image">
            <img src="/media/leafcare.png" alt="LeafCare" />
          </div>

          <div className="card-content-v2">
            <h3 className="card-title-v2">LeafCare</h3>
            <span className="card-domain">Agriculture & Computer Vision</span>

            <p className="card-desc-v2">
              Leaf disease detection platform analyzing plant images using ML models
              with multilingual support.
            </p>

            <div className="card-tags-v2">
              <span>#ComputerVision</span><span>#ML</span>
              <span>#Python</span><span>#Multilingual</span>
            </div>

            <a
              href="https://github.com/Divyansh-13/LeafCare.git"
              target="_blank"
              className="project-link-btn"
            >
              View Code
            </a>
          </div>
        </div>

        {/* ---------------- PROJECT 5 ---------------- */}
        <div className="project-card-horizontal">
          <div className="card-image">
            <img src="/media/modytube.png" alt="ModyTube" />
          </div>

          <div className="card-content-v2">
            <h3 className="card-title-v2">ModyTube</h3>
            <span className="card-domain">Music & Emotion AI</span>

            <p className="card-desc-v2">
              Mood-based music recommendation platform that curates playlists matching
              user emotions.
            </p>

            <div className="card-tags-v2">
              <span>#JavaScript</span><span>#EmotionAI</span>
              <span>#MusicTech</span>
            </div>

            <a
              href="https://mody-tube.vercel.app/"
              target="_blank"
              className="project-link-btn"
            >
              View Live
            </a>
          </div>
        </div>

        {/* ---------------- PROJECT 6 ---------------- */}
        <div className="project-card-horizontal">
          <div className="card-image">
            <img src="/media/Car_Price_Prediction.png" alt="Car Price Predictor" />
          </div>

          <div className="card-content-v2">
            <h3 className="card-title-v2">Car Price Predictor</h3>
            <span className="card-domain">Predictive Analytics</span>

            <p className="card-desc-v2">
              Implemented KNN algorithm to estimate vehicle prices based on mileage,
              age, and brand.
            </p>

            <div className="card-tags-v2">
              <span>#KNN</span><span>#MachineLearning</span>
              <span>#Python</span>
            </div>

            <a
              href="https://colab.research.google.com/drive/1-rFkvBvoJqGOiutzwaP8TmA6dEw2DzTl"
              target="_blank"
              className="project-link-btn"
            >
              View Code
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}