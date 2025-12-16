import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: 'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      author: 'John Smith',
      title: 'Marketing Director at XYZ Corp',
      rating: 5
    },
    {
      id: 2,
      quote: 'Positivus has been instrumental in transforming our digital presence. Their strategic approach to SEO and content marketing has significantly improved our search rankings and customer engagement.',
      author: 'Sarah Johnson',
      title: 'CEO at Tech Innovations',
      rating: 5
    },
    {
      id: 3,
      quote: 'Working with the Positivus team has been a game-changer for our business. Their expertise in PPC advertising and analytics has helped us optimize our marketing spend and achieve better ROI.',
      author: 'Michael Chen',
      title: 'Marketing Manager at Global Solutions',
      rating: 5
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#191a23' }}>
      <Container>
        <div className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div 
            style={{ 
              width: '0.5rem', 
              height: '0.5rem', 
              borderRadius: '50%', 
              backgroundColor: '#00d084' 
            }}
          ></div>
          <span style={{ color: '#00d084', fontWeight: 600, fontSize: '0.875rem' }}>Testimonials</span>
        </div>
        <h2 className="fw-bold mb-5" style={{ fontSize: '2.25rem', color: '#ffffff' }}>
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
        </h2>

        <Row className="g-4">
          {testimonials.map((testimonial, index) => (
            <Col key={testimonial.id} lg={4} md={6} xs={12}>
              <div
                style={{
                  backgroundColor: '#252a3a',
                  borderColor: '#404050',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderRadius: '1rem',
                  padding: '2rem',
                  height: '100%',
                  transition: 'all 0.3s ease',
                  opacity: Math.abs(index - currentIndex) <= 1 || (currentIndex === 0 && index === testimonials.length - 1) || (currentIndex === testimonials.length - 1 && index === 0) ? 1 : 0.5
                }}
              >
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} style={{ color: '#00d084', fontSize: '1rem' }}>★</span>
                  ))}
                </div>
                <p style={{ 
                  color: '#cccccc', 
                  marginBottom: '1.5rem',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                  fontStyle: 'italic'
                }}>
                  "{testimonial.quote}"
                </p>
                <div style={{ 
                  borderTopColor: '#404050',
                  borderTopWidth: '1px',
                  borderTopStyle: 'solid',
                  paddingTop: '1rem'
                }}>
                  <p style={{ 
                    fontWeight: 700, 
                    color: '#ffffff',
                    marginBottom: '0.25rem',
                    margin: 0
                  }}>
                    {testimonial.author}
                  </p>
                  <p style={{ 
                    color: '#999999', 
                    fontSize: '0.875rem',
                    margin: 0
                  }}>
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Navigation Controls */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '2rem',
          marginTop: '3rem'
        }}>
          <button
            onClick={handlePrev}
            style={{
              backgroundColor: 'transparent',
              border: '2px solid #00d084',
              color: '#00d084',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '1.25rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#00d084';
              e.currentTarget.style.color = '#191a23';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#00d084';
            }}
          >
            ←
          </button>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: index === currentIndex ? '#00d084' : '#666666',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            style={{
              backgroundColor: 'transparent',
              border: '2px solid #00d084',
              color: '#00d084',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '1.25rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#00d084';
              e.currentTarget.style.color = '#191a23';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#00d084';
            }}
          >
            →
          </button>
        </div>
      </Container>
    </section>
  );
}
