export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Skills</span>
          <h2 className="section-title">Technical Expertise</h2>
        </div>

        {/* Floating Icons */}
        <div className="floating-icons-container">
          <img src="/icon/python.png" alt="Python" className="floating-icon icon-1" />
          <img src="/icon/pytorch.png" alt="PyTorch" className="floating-icon icon-2" />
          <img src="/icon/tensorflow.png" alt="TensorFlow" className="floating-icon icon-3" />
          <img src="/icon/opencv.png" alt="OpenCV" className="floating-icon icon-4" />
          <img src="/icon/aws.png" alt="AWS" className="floating-icon icon-5" />
          <img src="/icon/github.png" alt="GitHub" className="floating-icon icon-6" />
          <img src="/icon/mysql.png" alt="MySQL" className="floating-icon icon-7" />
          <img src="/icon/vercel.png" alt="Vercel" className="floating-icon icon-8" />
          <img src="/icon/matplotlib.png" alt="Matplotlib" className="floating-icon icon-9" />
          <img src="/icon/c++.png" alt="C++" className="floating-icon icon-10" />
        </div>

        <div className="skills-grid">

          <div className="skill-category glass-card reveal">
            <h3>Core AI & ML</h3>
            <div className="skill-tags">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">PyTorch</span>
              <span className="skill-tag">TensorFlow</span>
              <span className="skill-tag">Scikit-Learn</span>
              <span className="skill-tag">Computer Vision</span>
              <span className="skill-tag">Transfer Learning</span>
              <span className="skill-tag">Neural Networks</span>
              <span className="skill-tag">Statistics & Probability</span>
            </div>
          </div>

          <div className="skill-category glass-card reveal delay-1">
            <h3>Generative AI & LLMs</h3>
            <div className="skill-tags">
              <span className="skill-tag">RAG</span>
              <span className="skill-tag">LangChain</span>
              <span className="skill-tag">LlamaIndex</span>
              <span className="skill-tag">Vector DBs</span>
              <span className="skill-tag">Prompt Engineering</span>
            </div>
          </div>

          <div className="skill-category glass-card reveal delay-2">
            <h3>AI Ops & Engineering</h3>
            <div className="skill-tags">
              <span className="skill-tag">CI/CD (GitHub Actions)</span>
              <span className="skill-tag">AWS</span>
            </div>
          </div>

          <div className="skill-category glass-card reveal delay-3">
            <h3>Data & Analytics</h3>
            <div className="skill-tags">
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">Pandas</span>
              <span className="skill-tag">NumPy</span>
              <span className="skill-tag">Data Visualization</span>
              <span className="skill-tag">Matplotlib</span>
            </div>
          </div>

            <div className="skill-category glass-card reveal delay-4">
            <h3>Machine Learning & Statistics</h3>
            <div className="skill-tags">
              <span className="skill-tag">Regression</span>
              <span className="skill-tag">Clustering</span>
              <span className="skill-tag">Feature Engineering</span>
              <span className="skill-tag">Ensemble Learning</span>
            </div>
          </div>

            <div className="skill-category glass-card reveal delay-5">
            <h3>Specialized AI</h3>
            <div className="skill-tags">
              <span className="skill-tag">Computer Vision </span>
              <span className="skill-tag">AI Agents</span>
              <span className="skill-tag">NLP (Transformers)</span>
              <span className="skill-tag">AI Security & Ethics</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
