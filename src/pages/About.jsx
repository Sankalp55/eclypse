import { ArrowRight, Users, Award, Globe, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import ParallaxSection from '../components/ui/ParallaxSection';
import BlurText from '../components/ui/BlurText';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Magnet from '../components/ui/Magnet';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <ParallaxSection
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
        speed={0.3}
        overlayColor="linear-gradient(135deg, rgba(10,10,20,0.9), rgba(120,90,30,0.6))"
        height="70vh"
      >
        <div className="about-hero-content">
          <ScrollReveal>
            <span className="section-tag">Our Story</span>
          </ScrollReveal>
          <h1 className="about-hero-title">
            <BlurText text="Redefining the Future of" delay={80} as="span" />
            <br />
            <GradientText from="#c8a45c" via="#d4a574" to="#e8d5b0" className="about-hero-gradient">
              Online Shopping
            </GradientText>
          </h1>
        </div>
      </ParallaxSection>

      {/* Mission */}
      <section className="section">
        <div className="section-container">
          <div className="about-mission-grid">
            <ScrollReveal direction="left">
              <div className="about-mission-text">
                <span className="section-tag">Our Mission</span>
                <h2>We curate the extraordinary so you don't have to search.</h2>
                <p>
                  ECLYPSE was born from a simple idea: online shopping should feel extraordinary.
                  We handpick every product, partnering with artisans and innovators worldwide to
                  bring you items that tell a story.
                </p>
                <p>
                  From sustainable materials to cutting-edge technology, every item in our collection
                  passes our rigorous quality and design standards.
                </p>
                <Magnet strength={0.15}>
                  <Link to="/products" className="btn btn-primary btn-lg">
                    Explore Our Collection <ArrowRight size={18} />
                  </Link>
                </Magnet>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
              <div className="about-mission-image">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="Our team"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section section-dark">
        <div className="section-container">
          <div className="about-stats-grid">
            {[
              { icon: <Users size={28} />, number: 25000, suffix: "+", label: "Happy Customers" },
              { icon: <Award size={28} />, number: 150, suffix: "+", label: "Premium Products" },
              { icon: <Globe size={28} />, number: 45, suffix: "+", label: "Countries Served" },
              { icon: <Leaf size={28} />, number: 98, suffix: "%", label: "Satisfaction Rate" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div className="about-stat-card">
                  <div className="about-stat-icon">{stat.icon}</div>
                  <div className="about-stat-number">
                    <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                  </div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="section-container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-tag">What drives us</span>
              <h2 className="section-title">
                <GradientText from="#c8a45c" via="#a89060" to="#d4a574">Our Values</GradientText>
              </h2>
            </div>
          </ScrollReveal>

          <div className="about-values-grid">
            {[
              {
                title: "Quality First",
                desc: "Every product is rigorously tested and vetted. We never compromise on quality, sourcing only the finest materials and craftsmanship.",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"
              },
              {
                title: "Sustainable Future",
                desc: "We partner with eco-conscious brands and use carbon-neutral shipping. Our packaging is 100% recyclable because the planet matters.",
                image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80"
              },
              {
                title: "Customer Obsessed",
                desc: "Your experience is everything. From our 24/7 support team to our 30-day hassle-free returns, we put you first, always.",
                image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
              },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 150}>
                <div className="about-value-card">
                  <div className="about-value-image">
                    <img src={value.image} alt={value.title} loading="lazy" />
                  </div>
                  <div className="about-value-content">
                    <h3>{value.title}</h3>
                    <p>{value.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <ParallaxSection
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80"
        speed={0.3}
        overlayColor="linear-gradient(135deg, rgba(10,10,20,0.85), rgba(80,60,20,0.7))"
        height="50vh"
      >
        <div className="cta-content">
          <ScrollReveal>
            <h2 className="cta-title">Join the ECLYPSE Community</h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="cta-desc">Be part of a movement that values quality, sustainability, and extraordinary design.</p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <div className="cta-actions">
              <Magnet strength={0.15}>
                <Link to="/signup" className="btn btn-primary btn-lg">
                  Get Started <ArrowRight size={18} />
                </Link>
              </Magnet>
            </div>
          </ScrollReveal>
        </div>
      </ParallaxSection>
    </div>
  );
}
