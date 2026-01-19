export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="timeline">

          {/* B.Tech */}
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <div className="timeline-date">
                <span className="date-badge">Oct 2022 - May 2026</span>
              </div>
              <h3>
                B.Tech in Computer Science Engineering (Artificial Intelligence and Machine Learning)
              </h3>
              <h4>Lloyd Institute of Engineering & Technology, Greater Noida</h4>
              <p>
                B.Tech in Computer Science Engineering (AI & ML), with a focus on machine learning,
                data structures, and algorithmic problem-solving.
              </p>
            </div>
          </div>

          {/* 12th */}
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <div className="timeline-date">
                <span className="date-badge">2020 - 2021</span>
              </div>
              <h3>Senior Secondary (Class XII) – Computer Science</h3>
              <h4>Saint James School, Hardoi</h4>
              <p>
                Completed Class XII with a focus on Computer Science, building early foundations
                in programming and problem-solving.
              </p>
            </div>
          </div>

          {/* 10th */}
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <div className="timeline-date">
                <span className="date-badge">2018 - 2019</span>
              </div>
              <h3>Secondary School (Class X)</h3>
              <h4>Saint James School, Hardoi</h4>
              <p>
                Completed Class X with a strong academic record, developing a solid foundation
                in mathematics and science.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
