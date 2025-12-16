import React from 'react';
import Header from '../components/Positivus/Header';
import Hero from '../components/Positivus/Hero';
import Services from '../components/Positivus/Services';
import CaseStudies from '../components/Positivus/CaseStudies';
import WorkingProcess from '../components/Positivus/WorkingProcess';
import Team from '../components/Positivus/Team';
import Testimonials from '../components/Positivus/Testimonials';
import Contact from '../components/Positivus/Contact';
import Footer from '../components/Positivus/Footer';
import { Container, Button } from 'react-bootstrap';

export default function Positivus() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <Header />
      <Hero />
      <Services />

      {/* CTA Section */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
        <Container>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
              backgroundColor: '#f3f3f3',
              borderRadius: '1rem',
              padding: '3rem',
              flexWrap: 'wrap'
            }}
          >
            <div>
              <h2 
                className="fw-bold" 
                style={{ 
                  fontSize: '2.25rem', 
                  color: '#191a23',
                  marginBottom: '1rem'
                }}
              >
                Let's make things happen
              </h2>
              <p 
                style={{ 
                  color: '#666666',
                  maxWidth: '500px',
                  margin: 0
                }}
              >
                Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
              </p>
            </div>
            <Button 
              className="px-5 py-3 fw-bold"
              style={{ 
                backgroundColor: '#191a23', 
                borderColor: '#191a23',
                fontSize: '1rem',
                whiteSpace: 'nowrap'
              }}
            >
              Get your free proposal
            </Button>
          </div>
        </Container>
      </section>

      <CaseStudies />
      <WorkingProcess />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
