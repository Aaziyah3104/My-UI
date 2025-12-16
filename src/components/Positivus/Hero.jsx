import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function Hero() {
  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h1 
              className="fw-bold" 
              style={{ 
                fontSize: '3.5rem', 
                marginBottom: '1.5rem',
                lineHeight: '1.2',
                color: '#191a23'
              }}
            >
              Navigating the <span style={{ color: '#00d084' }}>digital landscape</span> for success
            </h1>
            <p 
              style={{ 
                fontSize: '1.125rem', 
                color: '#666666', 
                marginBottom: '2rem',
                lineHeight: '1.6'
              }}
            >
              Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
            </p>
            <Button 
              className="px-5 py-3 fw-bold"
              style={{ 
                backgroundColor: '#191a23', 
                borderColor: '#191a23',
                fontSize: '1rem'
              }}
            >
              Book a consultation
            </Button>
          </Col>
          <Col lg={6}>
            <div 
              className="d-flex align-items-center justify-content-center"
              style={{
                height: '400px',
                background: 'linear-gradient(135deg, rgba(0, 208, 132, 0.1) 0%, rgba(0, 208, 132, 0.05) 100%)',
                borderRadius: '1rem',
                fontSize: '4rem'
              }}
            >
             <img src={"src/components/images/header-image.jpg"} alt=" "style={{width:650, height:650}}/>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Client Logos Section */}
      <Container style={{ marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid #e5e5e5' }}>
        <Row className="text-center align-items-center">
          <Col xs={6} sm={4} md={2} className="mb-3">
            <div><img src={"src/components/images/amazon.png"} style={{width:60,height:20}}/></div>
          </Col>
          <Col xs={6} sm={4} md={2} className="mb-3">
            <div><img src={"src/components/images/dribbble.png"} style={{width:70,height:20}}/></div>
          </Col>
          <Col xs={6} sm={4} md={2} className="mb-3">
            <div><img src={"src/components/images/hubspot.png"} style={{width:70,height:20}}/></div>
          </Col>
          <Col xs={6} sm={4} md={2} className="mb-3">
            <div><img src={"src/components/images/notion.png"} style={{width:70,height:30}}/></div>
          </Col>
          <Col xs={6} sm={4} md={2} className="mb-3">
            <div><img src={"src/components/images/netflix.png"} style={{width:70,height:30}}/></div>
          </Col>
          <Col xs={6} sm={4} md={2} className="mb-3">
            <div><img src={"src/components/images/zoom.png"} style={{width:60,height:20}}/></div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
