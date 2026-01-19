'use client'

export default function Contact() {
  const handleSubmit = async e => {
    e.preventDefault()

    const form = e.target
    const data = new FormData(form)

    await fetch('https://formspree.io/f/mbddobob', {
      method: 'POST',
      body: data,
      headers: {
        Accept: 'application/json'
      }
    })

    form.reset()
    alert('Message sent successfully!')
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-wrapper glass-card reveal">
          <div className="contact-form-container">
            <span className="form-label">I WOULD LOVE TO HEAR FROM YOU</span>
            <h2 className="form-heading">Contact.</h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input name="name" type="text" required />
              </div>

              <div className="form-group">
                <label>Your Email</label>
                <input name="email" type="email" required />
              </div>

              <div className="form-group">
                <label>Your Message</label>
                <textarea name="message" rows="5" required />
              </div>

              <button type="submit" className="btn btn-primary send-btn">
                Send
              </button>
            </form>
          </div>

          <div className="contact-info-panel">
            <h3>Get in Touch</h3>
            <p>📞 +91 9452425297</p>
            <p>✉️ sharmadivyansh022@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  )
}
