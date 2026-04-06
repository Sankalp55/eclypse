import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import Aurora from '../components/ui/Aurora';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <Aurora colorStops={["#1a1610", "#17140e", "#120f0a"]} speed={0.3} blur={120} opacity={0.4} />
        <div className="contact-hero-content">
          <ScrollReveal>
            <span className="section-tag">Get in touch</span>
            <h1>
              <GradientText from="#c8a45c" via="#d4a574" to="#e8d5b0">
                We'd Love to Hear From You
              </GradientText>
            </h1>
            <p>Have a question, feedback, or just want to say hello? We're here for you.</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="contact-container">
        <div className="contact-grid">
          <ScrollReveal direction="left">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Fill out the form and our team will get back to you within 24 hours.</p>

              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:hello@eclypse.co">hello@eclypse.co</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:+1234567890">+1 (234) 567-890</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong>Address</strong>
                    <span>123 Market Street, San Francisco, CA 94105</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Clock size={20} />
                  </div>
                  <div>
                    <strong>Hours</strong>
                    <span>Mon-Fri: 9AM - 6PM PST</span>
                  </div>
                </div>
              </div>

              <div className="contact-socials">
                <a href="#" className="contact-social-link">Instagram</a>
                <a href="#" className="contact-social-link">Twitter</a>
                <a href="#" className="contact-social-link">LinkedIn</a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={200}>
            <form onSubmit={handleSubmit} className="contact-form">
              {submitted && (
                <div className="contact-success">
                  <MessageCircle size={20} />
                  <span>Message sent! We'll get back to you soon.</span>
                </div>
              )}
              <div className="form-row">
                <div className="input-group-vertical">
                  <label>Name</label>
                  <input
                    type="text" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>
                <div className="input-group-vertical">
                  <label>Email</label>
                  <input
                    type="email" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="input-group-vertical">
                <label>Subject</label>
                <input
                  type="text" required value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="How can we help?"
                />
              </div>
              <div className="input-group-vertical">
                <label>Message</label>
                <textarea
                  required value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us more..."
                  rows={5}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={submitted}>
                <Send size={18} /> Send Message
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
