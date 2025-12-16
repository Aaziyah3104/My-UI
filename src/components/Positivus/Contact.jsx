import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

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
          <span style={{ color: '#00d084', fontWeight: 600, fontSize: '0.875rem' }}>Contact</span>
        </div>
        <h2 className="fw-bold mb-5" style={{ fontSize: '2.25rem', color: '#191a23' }}>
          Connect with Us: Let's Discuss Your Digital Marketing Needs
        </h2>

        <Row className="g-4">
          <Col lg={6} xs={12}>
            <Form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <Form.Group>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    borderWidth: '2px',
                    borderColor: '#e5e5e5',
                    borderRadius: '0.5rem',
                    padding: '0.75rem',
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d084';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e5e5';
                  }}
                />
              </Form.Group>

              <Form.Group>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    borderWidth: '2px',
                    borderColor: '#e5e5e5',
                    borderRadius: '0.5rem',
                    padding: '0.75rem',
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d084';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e5e5';
                  }}
                />
              </Form.Group>

              <Form.Group>
                <Form.Control
                  as="textarea"
                  name="message"
                  placeholder="Message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{
                    borderWidth: '2px',
                    borderColor: '#e5e5e5',
                    borderRadius: '0.5rem',
                    padding: '0.75rem',
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif',
                    resize: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d084';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e5e5';
                  }}
                />
              </Form.Group>

              <Button
                type="submit"
                style={{
                  backgroundColor: '#191a23',
                  borderColor: '#191a23',
                  borderWidth: '2px',
                  color: '#ffffff',
                  fontWeight: 600,
                  padding: '0.75rem 2rem',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#252a3a';
                  e.currentTarget.style.borderColor = '#252a3a';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#191a23';
                  e.currentTarget.style.borderColor = '#191a23';
                }}
              >
                Send Message
              </Button>
            </Form>
          </Col>

          <Col lg={6} xs={12}>
            <div 
              style={{
                height: '100%',
                minHeight: '400px',
                background: 'linear-gradient(135deg, rgba(0, 208, 132, 0.1) 0%, rgba(0, 208, 132, 0.05) 100%)',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem'
              }}
            >
              <img src="src/components/images/footer-image.jpg" alt="" style={{width:600,height:500}}/>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
