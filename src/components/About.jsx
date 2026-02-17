import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";
import { Typography, Box } from "@mui/material";
import FadeInSection from "./FadeInSection";
import developerImg from "../assets/developer.jpg";

const AboutSection = styled.section`
  max-width: 900px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 40px;

  h2 {
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(26px, 5vw, 32px);
    margin: 0;
    margin-right: 20px;

    &::before {
      content: "01.";
      color: ${({ theme }) => theme.colors.primary};
      margin-right: 10px;
      font-family: ${({ theme }) => theme.fonts.mono};
      font-size: clamp(20px, 3vw, 24px);
      font-weight: 400;
    }
  }
`;

const AboutText = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.1rem;
    margin-bottom: 15px;
  }
`;

const SkillList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(180px, 1fr));
  gap: 0 10px;
  padding: 0;
  margin: 20px 0 0 0;
  overflow: hidden;
  list-style: none;

  li {
    position: relative;
    margin-bottom: 15px;
    padding-left: 25px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 1.1rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};

    &::before {
      content: "▹";
      position: absolute;
      left: 0;
      color: ${({ theme }) => theme.colors.primary};
      font-size: 1.2rem;
      top: -2px;
    }
  }
`;

const ProfileImage = styled.div`
  max-width: 450px;
  margin: 0 auto;
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-top: 50px;
    max-width: 350px;
  }

  img {
    width: 100%;
    max-width: 100%;
    border-radius: 4px;
    filter: grayscale(100%) contrast(1.1) brightness(0.9); // Darker mood
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    object-fit: cover;
    aspect-ratio: 1 / 1;
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.8);

    &:hover {
      filter: none;
      box-shadow: 0 0 30px rgba(255, 26, 26, 0.3); // Red glow
    }
  }

  &::after {
    content: "";
    display: block;
    position: absolute;
    width: 100%;
    height: 100%;
    border: 2px solid ${({ theme }) => theme.colors.primary};
    top: 20px;
    left: 20px;
    z-index: -1;
    border-radius: 4px;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    background: rgba(255, 26, 26, 0.05);
  }

  @keyframes float {
    0% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
    100% {
      transform: translateY(0px);
    }
  }

  animation: float 6s ease-in-out infinite;

  &:hover::after {
    top: 15px;
    left: 15px;
    background: transparent;
  }
`;

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <SectionHeader>
          <h2>About Me</h2>
        </SectionHeader>
        <Row>
          <Col md={7}>
            <FadeInSection delay={0} direction="left">
              <AboutText>
                Hello! My name is Devaprasath, and I enjoy building intelligent
                systems that live on the internet. My journey started with web
                development, and over time it evolved into exploring how modern
                interfaces can integrate machine learning and AI capabilities.
              </AboutText>
            </FadeInSection>
            <FadeInSection delay={200} direction="left">
              <AboutText>
                Today, I focus on developing scalable React applications while
                working with Machine Learning models, Retrieval-Augmented
                Generation (RAG) architectures, and agentic AI systems. I’m
                particularly interested in building applications where AI can
                reason, retrieve relevant knowledge, and act autonomously within
                real-world workflows.
              </AboutText>
            </FadeInSection>
            <FadeInSection delay={400} direction="left">
              <AboutText>
                I also have a strong passion for <strong>Deep Learning</strong>{" "}
                and working with
                <strong> AI models</strong> to create intelligent interfaces.
              </AboutText>

              <AboutText>
                Here are a few technologies I've been working with recently:
              </AboutText>
              <SkillList>
                <li>React.js</li>
                <li>JavaScript (ES6+)</li>
                <li>Python & PyTorch</li>
                <li>Retrieval Augmented Generation</li>
                <li>Agentic AI Systems</li>
                <li>Material UI & Styled-components</li>
              </SkillList>
            </FadeInSection>
          </Col>
          <Col md={5}>
            <FadeInSection delay={200} direction="right">
              <ProfileImage>
                <img src={developerImg} alt="Devaprasath" />
              </ProfileImage>
            </FadeInSection>
          </Col>
        </Row>
      </Container>
    </AboutSection>
  );
};

export default About;
