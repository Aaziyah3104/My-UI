import React, { useState } from 'react';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';

export default function Header() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar bg="white" expand="lg" sticky="top" className="border-bottom" style={{ borderColor: '#e5e5e5' }}>
      <Container>
        <Navbar.Brand href="#" className="fw-bold" style={{ color: '#00d084', fontSize: '1.5rem' }}>
          ■ Positivus
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(expanded ? false : true)}
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-4">
            <Nav.Link href="#about" style={{ color: '#191a23', fontWeight: 500 }}>About us</Nav.Link>
            <Nav.Link href="#services" style={{ color: '#191a23', fontWeight: 500 }}>Services</Nav.Link>
            <Nav.Link href="#case-studies" style={{ color: '#191a23', fontWeight: 500 }}>Use Cases</Nav.Link>
            <Nav.Link href="#pricing" style={{ color: '#191a23', fontWeight: 500 }}>Pricing</Nav.Link>
            <Nav.Link href="#blog" style={{ color: '#191a23', fontWeight: 500 }}>Blog</Nav.Link>
            <Button 
              variant="outline-dark" 
              className="ms-2"
              style={{ borderColor: '#191a23', color: '#191a23' }}
            >
              Request a quote
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
