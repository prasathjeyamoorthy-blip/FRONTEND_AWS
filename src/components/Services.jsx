import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";
import FadeInSection from "./FadeInSection";
import { FaLaptopCode, FaBrain, FaRobot } from "react-icons/fa";

const ServicesSection = styled.section`
  padding: 100px 0;
  background-color: ${({ theme }) => theme.colors.background};
  position: relative;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 60px;
  position: relative;
  display: inline-block;

  &::before {
    content: "What I Do";
    display: block;
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.fonts.mono};
    margin-bottom: 10px;
  }
`;

const ServiceCard = styled.div`
  background: ${({ theme }) => theme.colors.cardBg};
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.colors.card};
  transition: all 0.3s ease;
  height: 100%;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 26, 26, 0.1);

  &:hover {
    transform: translateY(-10px);
    box-shadow: ${({ theme }) => theme.colors.hover};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 30px;
  border-radius: 50%;
  background: rgba(20, 20, 20, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  box-shadow: 0 0 15px rgba(255, 26, 26, 0.1);
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.primary};

  &::after {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    opacity: 0.05;
    z-index: 0;
  }

  svg {
    position: relative;
    z-index: 1;
    transition: transform 0.3s ease;
  }

  ${ServiceCard}:hover & svg {
    transform: scale(1.1);
  }
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 15px;
  color: ${({ theme }) => theme.colors.text};
`;

const ServiceDesc = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1rem;
  line-height: 1.6;
`;

const Services = () => {
  const services = [
    {
      title: "Intelligent Interfaces",
      desc: "Building modern React applications that seamlessly integrate AI-driven features and smart automation.",
      icon: <FaLaptopCode />,
    },
    {
      title: "Machine Learning Systems",
      desc: "Designing and implementing deep learning and RAG-based architectures for real-world applications.",
      icon: <FaBrain />,
    },
    {
      title: "Agentic AI Solutions",
      desc: "Developing autonomous, context-aware systems that retrieve, reason, and act intelligently.",
      icon: <FaRobot />,
    },
  ];

  return (
    <ServicesSection id="services">
      <Container>
        <FadeInSection>
          <SectionTitle>
            Think. Make.
            <br />
            Solve.
          </SectionTitle>
        </FadeInSection>
        <Row>
          {services.map((service, index) => (
            <Col lg={4} md={6} xs={12} key={index} className="mb-4">
              <FadeInSection delay={index * 100}>
                <ServiceCard>
                  <IconWrapper>{service.icon}</IconWrapper>
                  <ServiceTitle>{service.title}</ServiceTitle>
                  <ServiceDesc>{service.desc}</ServiceDesc>
                </ServiceCard>
              </FadeInSection>
            </Col>
          ))}
        </Row>
      </Container>
    </ServicesSection>
  );
};

export default Services;
