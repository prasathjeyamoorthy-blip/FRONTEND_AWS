import React from "react";
import styled from "styled-components";
import { Container } from "react-bootstrap";
import { Box, Typography } from "@mui/material";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import FadeInSection from "./FadeInSection";

const ContactSection = styled.section`
  max-width: 600px;
  margin: 0 auto;
  padding: 100px 0;
  background-color: ${({ theme }) => theme.colors.background};
  text-align: center;
`;

const Header = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.secondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 16px;
    margin-bottom: 20px;
  }
`;

const Title = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 800;
    margin-bottom: 20px;
    font-size: clamp(2.5rem, 5vw, 3.5rem);
  }
`;

const Subtitle = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.2rem;
    max-width: 600px;
    margin: 0 auto 40px;
  }
`;

const ContactButton = styled(Box)`
  display: inline-block;
  margin-bottom: 60px;

  a {
    color: ${({ theme }) => theme.colors.primary};
    border: 1px solid ${({ theme }) => theme.colors.primary};
    padding: 15px 30px;
    border-radius: 4px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 1rem;
    transition: all 0.3s ease;
    text-decoration: none;

    &:hover {
      background: rgba(255, 26, 26, 0.1);
      box-shadow: 0 0 15px ${({ theme }) => theme.colors.primary};
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const SocialIcons = styled(Box)`
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;

  a {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.5rem;
    transition: all 0.3s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
      transform: translateY(-3px);
      text-shadow: 0 0 10px ${({ theme }) => theme.colors.primary};
    }
  }
`;

const FooterText = styled(Typography)`
  && {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
    font-family: ${({ theme }) => theme.fonts.mono};
  }
`;

const Contact = () => {
  return (
    <ContactSection id="contact">
      <Container>
        <FadeInSection delay={0}>
          <Header variant="h6">04. What's Next?</Header>
        </FadeInSection>
        <FadeInSection delay={200}>
          <Title variant="h2">Get In Touch</Title>
        </FadeInSection>
        <FadeInSection delay={400}>
          <Subtitle>
            Whether you have a question, a project idea, or just want to say hi,
            I'll try my best to get back to you! Currently openness to new
            opportunities in frontend development and AI integration.
          </Subtitle>
        </FadeInSection>
        <FadeInSection delay={600}>
          <ContactButton>
            <a
              href="https://www.linkedin.com/in/devaprasath-j-957550375"
              target="_blank"
              rel="noopener noreferrer"
            >
              Say Hello
            </a>
          </ContactButton>
        </FadeInSection>

        <FadeInSection delay={800}>
          <SocialIcons>
            <a
              href="https://github.com/Devaprasath-J"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/devaprasath-j-957550375"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
            <a href="mailto:devaprasathj@gmail.com">
              <FaEnvelope />
            </a>
          </SocialIcons>
        </FadeInSection>

        <FooterText>Designed & Built by Devaprasath J</FooterText>
      </Container>
    </ContactSection>
  );
};

export default Contact;
