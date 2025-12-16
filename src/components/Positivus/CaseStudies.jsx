import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      title: 'Local Restaurant',
      description: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
      metric: '50% increase in traffic'
    },
    {
      id: 2,
      title: 'B2B Software Company',
      description: 'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
      metric: '200% increase in traffic'
    },
    {
      id: 3,
      title: 'National Retail Chain',
      description: 'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
      metric: '25% increase in followers'
    }
  ];

  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#f3f3f3' }}>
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
          <span style={{ color: '#00d084', fontWeight: 600, fontSize: '0.875rem' }}>Case Studies</span>
        </div>
        <h2 className="fw-bold mb-5" style={{ fontSize: '2.25rem', color: '#191a23' }}>
          Explore Real-Life Examples of Our Proven Digital Marketing Success
        </h2>

        <Row className="g-4">
          {caseStudies.map((study) => (
            <Col key={study.id} lg={4} md={6} xs={12}>
              <div
                style={{
                  backgroundColor: '#191a23',
                  borderRadius: '1rem',
                  padding: '2rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  border: '2px solid #191a23'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <h3 className="fw-bold mb-3" style={{ color: '#ffffff', fontSize: '1.25rem' }}>
                  {study.title}
                </h3>
                <p style={{ 
                  color: '#cccccc', 
                  fontSize: '0.95rem',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  {study.description}
                </p>
                <a 
                  href="#"
                  style={{ 
                    color: '#00d084', 
                    fontWeight: 600, 
                    textDecoration: 'none',
                    marginTop: 'auto',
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
