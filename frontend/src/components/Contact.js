import React, { useState } from 'react';
import '../styles/contact.css';
import Typing from './Typing';
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [statusMsg, setStatusMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMsg('');

    try {
      const payload = {
        ...formData,
        access_key: 'd27d60d0-a30d-4858-b56e-83b21d0668ed',
        botcheck: '',       
        subject: 'New message from Portfolio Contact Form',
        from_name: formData.name,
      };
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (data.success) {
        setStatusMsg('✅ Your message has been sent!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatusMsg('❌ Failed to send. Please try again.');
      }
    } catch {
      setStatusMsg('❌ Error sending message. Try again later.');
    }

    setIsSubmitting(false);
  };

  return (
    <section className="contact-section" id="contact" style={{ scrollMarginTop: '72px' }}>
      <div className="contact-container">

        {/* Heading + sub above the two columns */}
        <div className="contact-header">
          <Typing text="Contact Me" />
          <p className="contact-subtext">
            I'm always open to new opportunities, collaborations, or just a good tech conversation.
            Feel free to reach out — I'll get back to you soon.
          </p>
        </div>

        <div className="contact-body">
          <div className="contact-info">
            <h3>Let's work together</h3>
            <p>
              Whether you have a project idea, a question about my work, or want to discuss
              a potential collaboration — my inbox is always open.
            </p>

            <ul className="contact-details">
              <li>
                <span className="ci-icon"><FaEnvelope /></span>
                <div>
                  <strong>Email</strong>
                  <span>ankitasonawane006@gmail.com</span>
                </div>
              </li>
              <li>
                <span className="ci-icon"><FaMapMarkerAlt /></span>
                <div>
                  <strong>Location</strong>
                  <span>Jai Tower Kokanwadi,Chhatrapati Sambhajinagar, Maharashtra, India</span>
                </div>
              </li>
              <li>
                <span className="ci-icon"><FaLinkedin /></span>
                <div>
                  <strong>LinkedIn</strong>
                  <a
                    href="https://www.linkedin.com/in/ankita-sonawane-456ab1325/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ankita-sonawane
                  </a>
                </div>
              </li>
              <li>
                <span className="ci-icon"><FaGithub /></span>
                <div>
                  <strong>GitHub</strong>
                  <a
                    href="https://github.com/AnkitaSonawane2003"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AnkitaSonawane2003
                  </a>
                </div>
              </li>
            </ul>

            <div className="contact-availability">
              <span className="availability-dot" />
              Available for freelance & full-time roles
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit} className="contact-form">
              {/* Honeypot field — hidden from users, catches bots */}
              <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
              />

              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                placeholder="Tell me about your project or idea..."
                value={formData.message}
                onChange={handleChange}
              />

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send Message →'}
              </button>
            </form>

            {statusMsg && <p className="status-message">{statusMsg}</p>}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
