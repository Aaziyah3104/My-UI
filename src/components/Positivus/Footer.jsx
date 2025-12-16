import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#191a23', color: '#ffffff', padding: '4rem 0 2rem' }}>
      <Container>
        <Row className="mb-5 g-4">
          <Col lg={3} md={6} xs={12}>
            <h5 className="fw-bold mb-3" style={{ color: '#00d084', fontSize: '1.25rem' }}>
              ■ Positivus
            </h5>
            <p style={{ fontSize: '0.875rem', color: '#cccccc', lineHeight: '1.6' }}>
              Your digital marketing partner for success. We help businesses grow and thrive online.
            </p>
          </Col>

          <Col lg={2} md={6} xs={12}>
            <h6 className="fw-bold mb-3" style={{ color: '#ffffff' }}>Company</h6>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#about" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  About us
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#services" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Services
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#blog" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Blog
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#contact" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Contact
                </a>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} xs={12}>
            <h6 className="fw-bold mb-3" style={{ color: '#ffffff' }}>Resources</h6>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#help" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Help Center
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#docs" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Documentation
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#faq" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  FAQ
                </a>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} xs={12}>
            <h6 className="fw-bold mb-3" style={{ color: '#ffffff' }}>Legal</h6>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#privacy" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Privacy Policy
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#terms" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Terms of Service
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="#cookies" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  Cookie Policy
                </a>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <h6 className="fw-bold mb-3" style={{ color: '#ffffff' }}>Contact</h6>
            <div style={{ fontSize: '0.875rem', color: '#cccccc', lineHeight: '1.8' }}>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Email:</strong> info@positivus.com
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Phone:</strong> 555 567 8901
              </p>
              <p style={{ marginBottom: '1rem' }}>
                <strong>Address:</strong> 1234 Main St, Moonstone City, Stardust State 12345
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="#facebook" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '1.25rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  f
                </a>
                <a href="#twitter" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '1.25rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  𝕏
                </a>
                <a href="#linkedin" style={{ color: '#cccccc', textDecoration: 'none', fontSize: '1.25rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#00d084'}
                  onMouseLeave={(e) => e.target.style.color = '#cccccc'}>
                  in
                </a>
              </div>
            </div>
          </Col>
        </Row>

        {/* Divider */}
        <Row>
          <Col xs={12}>
            <div style={{ borderTopColor: '#404050', borderTopWidth: '1px', borderTopStyle: 'solid', margin: '2rem 0' }}></div>
          </Col>
        </Row>

        {/* Bottom Footer */}
        <Row className="align-items-center">
          <Col md={6} xs={12} className="text-center text-md-start mb-3 mb-md-0">
            <p style={{ fontSize: '0.875rem', color: '#999999', margin: 0 }}>
              © 2024 Positivus. All Rights Reserved.
            </p>
          </Col>
          <Col md={6} xs={12} className="text-center text-md-end">
            <a href="#privacy" style={{ color: '#999999', textDecoration: 'none', fontSize: '0.875rem', marginRight: '2rem', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = '#00d084'}
              onMouseLeave={(e) => e.target.style.color = '#999999'}>
              Privacy Policy
            </a>
            <a href="#terms" style={{ color: '#999999', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.target.style.color = '#00d084'}
              onMouseLeave={(e) => e.target.style.color = '#999999'}>
              Terms of Service
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
