import React from 'react'
import '../styles/About.css'

const About = () => (
  <section className="about">
    <h2>About Studiowalah</h2>
    <p>
      Studiowalah is India’s first on-demand doorstep photography platform offering instant prints
      at your location. We're redefining the photography experience by turning smartphones into
      booking tools and homes into studios.
    </p>
    <p>No travel. No waiting. Just Click. Print. Delivered.</p>
    
      <div className="features">
        <h2>Key Features</h2>
        <ul>
          <li>✅ On-demand booking via app</li>
          <li>✅ Professional photographers at your doorstep</li>
          <li>✅ Instant prints – passport, portrait, fashion, product</li>
          <li>✅ Available 7 days a week</li>
          <li>✅ Serving your city – expanding soon</li>
        </ul>
      </div>

      <div className="how-it-works">
        <h2>How It Works</h2>
        <ol>
          <li>📲 Book on the App – Choose your service, date & location</li>
          <li>🚐 We Arrive with Gear & Printer</li>
          <li>📸 We Click. We Print.</li>
          <li>🖼 Receive Your Photos Instantly – No Waiting</li>
        </ol>
      </div>

      <div className="cta">
        <h3>Download Now</h3>
        <div className="buttons">
          <button className="btn blue">🔵 Android</button>
          <button className="btn purple">🟣 iOS</button>
        </div>
        <p>Book your first shoot and get ₹50 off!</p>
      </div>
  </section>
)

export default About
