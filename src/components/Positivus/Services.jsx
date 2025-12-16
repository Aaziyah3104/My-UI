import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Search engine optimization',
      bgColor: '#ffffff',
      borderColor: '#e5e5e5',
      textColor: '#191a23',
      linkColor: '#191a23'
    },
    {
      id: 2,
      title: 'Pay-per-click advertising',
      bgColor: '#00d084',
      borderColor: '#00d084',
      textColor: '#ffffff',
      linkColor: '#ffffff'
    },
    {
      id: 3,
      title: 'Social Media Marketing',
      bgColor: '#191A23',
      borderColor: '#191A23',
      textColor: '#ffffff',
      linkColor: '#ffffff'
    },
    {
      id: 4,
      title: 'Email Marketing',
      bgColor: '#ffffff',
      borderColor: '#e5e5e5',
      textColor: '#191a23',
      linkColor: '#191a23'
    },
    {
      id: 5,
      title: 'Content Creation',
      bgColor: '#191a23',
      borderColor: '#191a23',
      textColor: '#ffffff',
      linkColor: '#e5e5e5'
    },
    {
      id: 6,
      title: 'Analytics and Tracking',
      bgColor: '#00d084',
      borderColor: '#00d084',
      textColor: '#ffffff',
      linkColor: '#ffffff'
    }
  ];

  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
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
          <span style={{ color: '#00d084', fontWeight: 600, fontSize: '0.875rem' }}>Services</span>
        </div>
        <h2 className="fw-bold mb-5" style={{ fontSize: '2.25rem', color: '#191a23' }}>
          Our Service Offerings
        </h2>

        <Row className="g-4">
          {services.map((service) => (
            <Col key={service.id} lg={4} md={6} xs={12}>
              <div
                style={{
                  backgroundColor: service.bgColor,
                  borderColor: service.borderColor,
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderRadius: '1rem',
                  padding: '2rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <h3 className="fw-bold mb-3" style={{ color: service.textColor, fontSize: '1.25rem' }}>
                  {service.title}
                </h3>
                <p style={{ 
                  color: service.textColor, 
                  fontSize: '0.95rem',
                  marginBottom: 'auto',
                  opacity: 0.8
                }}>
                  Enhance your business with our {service.title.toLowerCase()} services.
                </p>
                <a 
                  href="#"
                  style={{ 
                    color: service.linkColor, 
                    fontWeight: 600, 
                    textDecoration: 'none',
                    marginTop: '1.5rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  Learn more →
                </a>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
