import React from 'react'

export default function Contact() {
  return (
    <div>
       <section id="contact" className="contact-section">
        <div className="container">
          <h1 className="text-center text-primary mb-5">Contact Me</h1>

          <div className="contact-box">
            <input type="text" className="form-control mb-3" placeholder="Name" />

            <input type="email" className="form-control mb-3" placeholder="Email" />

            <textarea className="form-control mb-3" rows="5" placeholder="Message"></textarea>

            <button className="btn btn-dark w-100">
              Send Message
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
