import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";
import { Typography, Paper, Box } from "@mui/material";
import FadeInSection from "./FadeInSection";

const SkillsSection = styled.section`
  background-color: ${({ theme }) => theme.colors.background};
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
      content: "02.";
      color: ${({ theme }) => theme.colors.primary};
      margin-right: 10px;
      font-family: ${({ theme }) => theme.fonts.mono};
      font-size: clamp(20px, 3vw, 24px);
      font-weight: 400;
    }
  }
`;

const SkillCategory = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.white};
    font-weight: 600;
    margin-bottom: 15px;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
    display: inline-block;
    padding-bottom: 5px;
    text-shadow: 0 0 5px rgba(255, 26, 26, 0.2);
  }
`;

const StyledPaper = styled(Paper)`
  && {
    background-color: ${({ theme }) => theme.colors.cardBg};
    padding: 20px;
    height: 100%;
    transition: all 0.3s ease;
    border: 1px solid rgba(255, 26, 26, 0.1);
    box-shadow: ${({ theme }) => theme.colors.card};

    &:hover {
      transform: translateY(-5px) scale(1.02);
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: ${({ theme }) => theme.colors.hover};
    }
  }
`;

const SkillItem = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  &::before {
    content: "▹";
    color: ${({ theme }) => theme.colors.primary};
    margin-right: 10px;
  }
`;

const Skills = () => {
  return (
    <SkillsSection id="skills">
      <Container>
        <SectionHeader>
          <h2>Skills & Expertise</h2>
        </SectionHeader>
        <Row>
          <Col md={6} className="mb-4">
            <FadeInSection delay={0}>
              <StyledPaper elevation={3}>
                <SkillCategory variant="h6">Technical Skills</SkillCategory>
                <Box>
                  {[
                    "React.js",
                    "JavaScript (ES6+)",
                    "HTML5 & CSS3",
                    "Responsive Design (Flexbox, Grid)",
                    "Material UI, Bootstrap",
                    "Styled-components",
                    "Git & GitHub",
                    "Python",
                    "PyTorch (DL Basics)",
                    "REST API Integration",
                    "Basic Node.js",
                  ].map((skill, index) => (
                    <FadeInSection
                      delay={index * 50}
                      key={index}
                      direction="right"
                    >
                      <SkillItem>{skill}</SkillItem>
                    </FadeInSection>
                  ))}
                </Box>
              </StyledPaper>
            </FadeInSection>
          </Col>
          <Col md={6} className="mb-4">
            <FadeInSection delay={300}>
              <StyledPaper elevation={3}>
                <SkillCategory variant="h6">Conceptual Strengths</SkillCategory>
                <Box>
                  {[
                    "Frontend Architecture",
                    "UI/UX Sensitivity",
                    "Data Structures (Stack, Queue)",
                    "Deep Learning Fundamentals",
                    "Performance Optimization",
                    "Problem Solving",
                  ].map((skill, index) => (
                    <FadeInSection
                      delay={index * 50}
                      key={index}
                      direction="right"
                    >
                      <SkillItem>{skill}</SkillItem>
                    </FadeInSection>
                  ))}
                </Box>
              </StyledPaper>
            </FadeInSection>
          </Col>
        </Row>
      </Container>
    </SkillsSection>
  );
};

export default Skills;
