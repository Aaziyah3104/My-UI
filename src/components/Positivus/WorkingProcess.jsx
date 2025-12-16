import React, { useState } from 'react';
import { Container } from 'react-bootstrap';

export default function WorkingProcess() {
  const [expandedStep, setExpandedStep] = useState(null);
  const [stepClicks, setStepClicks] = useState({});

  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
    },
    {
      number: '02',
      title: 'Research and Strategy Development',
      description:
        'We will conduct thorough market research and develop a comprehensive strategy tailored to your business goals and competitive landscape.'
    },
    {
      number: '03',
      title: 'Implementation',
      description:
        'Our team will implement the strategy using the latest tools and best practices in digital marketing to ensure maximum effectiveness.'
    },
    {
      number: '04',
      title: 'Monitoring and Optimization',
      description:
        'We continuously monitor your campaigns and optimize them for better performance and improved return on investment.'
    },
    {
      number: '05',
      title: 'Reporting and Communication',
      description:
        'We provide regular reports and maintain transparent communication about your progress and the results we are achieving.'
    },
    {
      number: '06',
      title: 'Continual Improvement',
      description:
        'We stay ahead of industry changes and continuously improve your marketing efforts based on new trends and data insights.'
    }
  ];

  const handleStepClick = (number) => {
    setExpandedStep(prev => (prev === number ? null : number));

    setStepClicks(prev => ({
      ...prev,
      [number]: (prev[number] || 0) + 1
    }));
  };

  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#f3f3f3' }}>
      <Container>
        <div
          className="mb-4"
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <div
            style={{
              width: '0.5rem',
              height: '0.5rem',
              borderRadius: '50%',
              backgroundColor: '#00d084'
            }}
          />
          <span style={{ color: '#00d084', fontWeight: 600, fontSize: '0.875rem' }}>
            Our Process
          </span>
        </div>

        <h2
          className="fw-bold mb-5"
          style={{ fontSize: '2.25rem', color: '#191a23' }}
        >
          Our Working Process: Step-by-Step Guide to Achieving Your Business Goals
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {steps.map(step => {
            const clickCount = stepClicks[step.number] || 0;
            const isEvenClick = clickCount % 2 === 0;

            return (
              <button
                key={step.number}
                onClick={() => handleStepClick(step.number)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <div
                  style={{
                    backgroundColor: isEvenClick ? '#ffffff' : '#00d084',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: isEvenClick ? '#e5e5e5' : '#00d084',
                    borderRadius: '2rem',
                    boxShadow: '0px 5px 3px -2px rgba(0,0,0,1)',
                    padding: '1.5rem',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1.5rem',
                      flex: 1
                    }}
                  >
                    <span
                      style={{
                        fontSize: '2rem',
                        fontWeight: 700,
                        color: '#070707ff',
                        minWidth: '60px'
                      }}
                    >
                      {step.number}
                    </span>

                    <div>
                      <h3
                        style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#191a23',
                          marginBottom: '0.5rem'
                        }}
                      >
                        {step.title}
                      </h3>

                      {expandedStep === step.number && (
                        <p
                          style={{
                            color: '#050505ff',
                            marginTop: '1rem',
                            fontSize: '0.95rem',
                            lineHeight: '1.6'
                          }}
                        >
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: '1.5rem',
                      color: '#00d084',
                      transition: 'transform 0.3s ease',
                      transform:
                        expandedStep === step.number
                          ? 'rotate(180deg)'
                          : 'rotate(0deg)',
                      minWidth: '30px',
                      textAlign: 'center'
                    }}
                  >
                    ▼
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
