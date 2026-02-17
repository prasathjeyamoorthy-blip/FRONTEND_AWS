import React from "react";
import styled, { keyframes } from "styled-components";
import { Container, Row, Col } from "react-bootstrap";
import {
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Box,
} from "@mui/material";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import FadeInSection from "./FadeInSection";

const ProjectsSection = styled.section`
  padding: 100px 0;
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
      content: "03.";
      color: ${({ theme }) => theme.colors.secondary};
      margin-right: 10px;
      font-family: ${({ theme }) => theme.fonts.mono};
      font-size: clamp(20px, 3vw, 24px);
      font-weight: 400;
    }
  }
`;

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(255, 26, 26, 0.2);
    border-color: rgba(255, 26, 26, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 26, 26, 0.6);
    border-color: #ff1a1a;
  }
  100% {
    box-shadow: 0 0 5px rgba(255, 26, 26, 0.2);
    border-color: rgba(255, 26, 26, 0.3);
  }
`;

const ProjectCard = styled(Card)`
  && {
    background-color: #0a0a0a;
    color: ${({ theme }) => theme.colors.text};
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition:
      transform 0.3s ease,
      background-color 0.3s ease;
    border: 1px solid rgba(139, 0, 0, 0.3);
    box-shadow: none;

    &:hover {
      background-color: #111111;
      transform: translateY(-6px);
      animation: ${glowAnimation} 2s infinite ease-in-out;
    }
  }
`;

const TechStack = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
`;

const StyledChip = styled(Chip)`
  && {
    background-color: rgba(255, 26, 26, 0.1);
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
    border: 1px solid rgba(255, 26, 26, 0.2);
  }
`;

const ProjectTitle = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.white};
    font-weight: 700;
    margin-bottom: 10px;
    transition: color 0.3s ease;
  }
`;

const ProjectDescription = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.95rem;
    margin-bottom: 15px;
  }
`;

const ProjectCardActions = styled(CardActions)`
  && {
    justify-content: flex-end;
    padding: 16px;
  }
`;

const IconButton = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.2rem;
  margin-left: 15px;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: scale(1.1);
    text-shadow: 0 0 5px ${({ theme }) => theme.colors.primary};
  }
`;

const projectsData = [
  {
    title: "AI-based Finance Assistant",
    description:
      "An intelligent expense tracking concept featuring a dashboard for visualizing spending habits and predictive analysis for future expenses using machine learning models.",
    tech: ["React", "Chart.js", "Python", "Flask"],
    links: { github: "#", external: "#" },
  },
  {
    title: "Deep Learning Image Generator",
    description:
      "A React interface for a Stable Diffusion model. Allows users to input prompts and generate unique images. Features a gallery of generated artwork.",
    tech: ["React", "Material UI", "PyTorch", "REST API"],
    links: { github: "#", external: "#" },
  },
  {
    title: "Multi-Game React Game Hub",
    description:
      "A centralized hub for various browser-based games developed in React. Includes leaderboards and user profiles.",
    tech: ["React", "Redux", "Styled-Components"],
    links: { github: "#", external: "#" },
  },
  {
    title: "Clean Weather App",
    description:
      "A minimalist weather application providing real-time forecasts. Focus on clean UI/UX and responsive design principles.",
    tech: ["React", "OpenWeatherMap API", "Bootstrap"],
    links: { github: "#", external: "#" },
  },
];

const Projects = () => {
  return (
    <ProjectsSection id="projects">
      <Container>
        <SectionHeader>
          <h2>Some Things I've Built</h2>
        </SectionHeader>
        <Row>
          {projectsData.map((project, index) => (
            <Col lg={6} md={12} xs={12} className="mb-4" key={index}>
              <FadeInSection delay={index * 100}>
                <ProjectCard elevation={4}>
                  <CardContent>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={2}
                    >
                      <Typography
                        variant="overline"
                        color="secondary"
                        sx={{ fontFamily: '"Fira Code", monospace' }}
                      >
                        Featured Project
                      </Typography>
                      <Box>
                        <IconButton href={project.links.github}>
                          <FaGithub />
                        </IconButton>
                        <IconButton href={project.links.external}>
                          <FaExternalLinkAlt />
                        </IconButton>
                      </Box>
                    </Box>
                    <ProjectTitle variant="h5">{project.title}</ProjectTitle>
                    <ProjectDescription variant="body2">
                      {project.description}
                    </ProjectDescription>
                    <TechStack>
                      {project.tech.map((tech) => (
                        <StyledChip key={tech} label={tech} size="small" />
                      ))}
                    </TechStack>
                  </CardContent>
                </ProjectCard>
              </FadeInSection>
            </Col>
          ))}
        </Row>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
