import React from 'react'
import '../styles/DoorstepBooking.css'

const DoorstepBooking = () => (
  <section className="doorstep">
    <h2>🚪 Doorstep Booking</h2>
    <p>
      Skip the studio — our professionals come to you with lighting, background, and instant printers.
    </p>
    <ol>
      <li>📅 Choose your service and schedule a slot</li>
      <li>📍 Provide your address and contact info</li>
      <li>💳 Pay online or at the time of service</li>
      <li>📸 Enjoy instant, professional-quality photos at home</li>
    </ol>
    <button className="btn orange">Book a Shoot</button>
  </section>
)

export default DoorstepBooking
