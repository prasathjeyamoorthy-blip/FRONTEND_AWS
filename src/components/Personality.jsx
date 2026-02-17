import React from "react";
import styled, { keyframes } from "styled-components";
import { Container, Row, Col } from "react-bootstrap";
import { Typography, Paper } from "@mui/material";
import {
  FaBrain,
  FaLightbulb,
  FaSearch,
  FaCode,
  FaRocket,
} from "react-icons/fa";
import { VscDebugConsole } from "react-icons/vsc";
import FadeInSection from "./FadeInSection";

const PersonalitySection = styled.section`
  padding: 80px 0;
  background-color: ${({ theme }) => theme.colors.background};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 60px;
  flex-direction: column;

  h2 {
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(26px, 5vw, 32px);
    margin-bottom: 10px;
  }

  p {
    text-align: center;
    max-width: 600px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const TraitCard = styled(Paper)`
  && {
    background-color: ${({ theme }) => theme.colors.cardBg};
    padding: 30px 20px;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    transition: all 0.3s ease;
    border: 1px solid rgba(255, 26, 26, 0.1);
    box-shadow: ${({ theme }) => theme.colors.card};
    animation: ${float} 6s ease-in-out infinite;
    animation-delay: ${({ $delay }) => $delay}s;

    &:hover {
      transform: translateY(-5px) scale(1.02);
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: ${({ theme }) => theme.colors.hover};
      animation-play-state: paused; /* Pause float on hover for stability */

      .icon-wrapper {
        color: ${({ theme }) => theme.colors.primary};
        transform: rotateY(360deg) scale(1.1);
        text-shadow: 0 0 10px ${({ theme }) => theme.colors.primary};
      }
    }
  }
`;

const IconWrapper = styled.div`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 20px;
  transition: color 0.3s ease;
`;

const TraitTitle = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
    margin-bottom: 10px;
  }
`;

const TraitDescription = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
  }
`;

const traits = [
  {
    icon: <FaBrain />,
    title: "Analytical Thinker",
    description:
      "I enjoy breaking down complex problems into manageable logical components.",
  },
  {
    icon: <FaLightbulb />,
    title: "Continuous Learner",
    description:
      "Always staying updated with the latest in frontend tech and AI advancements.",
  },
  {
    icon: <FaSearch />,
    title: "Detail-Oriented",
    description:
      "A keen eye for design nuances and code quality, ensuring a polished final product.",
  },
  {
    icon: <FaRocket />,
    title: "Self-driven Builder",
    description:
      "Motivated to bring ideas to life through code, from concept to deployment.",
  },
  {
    icon: <VscDebugConsole />,
    title: "Pratical Problem Solver",
    description:
      "Focusing on efficient, real-world solutions that balance creativity and functionality.",
  },
  {
    icon: <FaCode />,
    title: "Clean Code Advocate",
    description:
      "Writing maintainable, readable, and scalable code is a top priority for me.",
  },
];

const Personality = () => {
  return (
    <PersonalitySection>
      <Container>
        <SectionHeader>
          <h2>Work & Personality Traits</h2>
          <Typography variant="body1">
            Code is not just about syntax; it's about the mindset behind the
            solution.
          </Typography>
        </SectionHeader>
        <Row>
          {traits.map((trait, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <FadeInSection delay={index * 100}>
                <TraitCard elevation={2} $delay={index * 0.2}>
                  <IconWrapper className="icon-wrapper">
                    {trait.icon}
                  </IconWrapper>
                  <TraitTitle variant="h6">{trait.title}</TraitTitle>
                  <TraitDescription>{trait.description}</TraitDescription>
                </TraitCard>
              </FadeInSection>
            </Col>
          ))}
        </Row>
      </Container>
    </PersonalitySection>
  );
};

export default Personality;
