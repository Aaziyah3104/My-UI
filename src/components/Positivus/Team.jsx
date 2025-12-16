import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function Team() {
  const teamMembers = [
    {
      id: 1,
      name: 'John Smith',
      role: 'CEO and Founder',
      description: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
      initials: 'JS'
    },
    {
      id: 2,
      name: 'Jane Doe',
      role: 'Director of Operations',
      description: '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
      initials: 'JD'
    },
    {
      id: 3,
      name: 'Michael Brown',
      role: 'Senior SEO Specialist',
      description: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
      initials: 'MB'
    },
    {
      id: 4,
      name: 'Emily Johnson',
      role: 'PPC Manager',
      description: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
      initials: 'EJ'
    },
    {
      id: 5,
      name: 'Brian Williams',
      role: 'Social Media Specialist',
      description: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics',
      initials: 'BW'
    },
    {
      id: 6,
      name: 'Sarah Kim',
      role: 'Content Creator',
      description: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content',
      initials: 'SK'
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
          <span style={{ color: '#00d084', fontWeight: 600, fontSize: '0.875rem' }}>Team</span>
        </div>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '3rem',
          flexWrap: 'wrap',
          gap: '2rem'
        }}>
          <h2 className="fw-bold" style={{ fontSize: '2.25rem', color: '#191a23', margin: 0 }}>
            Meet the skilled and experienced team behind our successful digital marketing strategies
          </h2>
          <Button 
            className="d-none d-lg-inline-block"
            style={{ 
              backgroundColor: 'transparent', 
              border: 'none', 
              color: '#191a23',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            See all team →
          </Button>
        </div>

        <Row className="g-4">
          {teamMembers.map((member) => (
            <Col key={member.id} lg={4} md={6} xs={12}>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e5e5e5',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderRadius: '1rem',
                   boxShadow: '0px 5px 3px -2px rgba(0,0,0,1)',
                  padding: '2rem',
                  height: '100%',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#00d084';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e5e5e5';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: '#00d084',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '1.125rem',
                      flexShrink: 0
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 style={{ 
                      fontSize: '1rem', 
                      fontWeight: 700, 
                      color: '#191a23',
                      marginBottom: '0.25rem',
                      margin: 0
                    }}>
                      {member.name}
                    </h3>
                    <p style={{ 
                      color: '#00d084', 
                      fontSize: '0.875rem', 
                      fontWeight: 600,
                      margin: 0
                    }}>
                      {member.role}
                    </p>
                  </div>
                </div>
                <p style={{ 
                  color: '#666666', 
                  fontSize: '0.875rem',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {member.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>

        <Button 
          className="d-lg-none w-100 mt-4"
          style={{ 
            backgroundColor: 'transparent', 
            borderColor: '#191a23',
            borderWidth: '2px',
            color: '#191a23',
            fontWeight: 600,
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem'
          }}
        >
          See all team
        </Button>
      </Container>
    </section>
  );
}
