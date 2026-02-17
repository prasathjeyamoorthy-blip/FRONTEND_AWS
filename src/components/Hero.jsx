import React from "react";
import styled from "styled-components";
import { Button } from "@mui/material";
import FadeInSection from "./FadeInSection";

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 0;
  background: transparent;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: auto;
    padding: 120px 0 80px 0;
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
  padding: 0 20px;
`;

const IntroLabel = styled.span`
  display: block;
  font-family: ${({ theme }) => theme.fonts.mono};
  color: ${({ theme }) => theme.colors.primary};
  font-size: clamp(1rem, 3vw, 1.2rem);
  margin-bottom: 20px;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-shadow: 0 0 10px ${({ theme }) => theme.colors.primary};
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.5rem, 8vw, 5.5rem);
  font-weight: 800;
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 30px;
  text-transform: uppercase;
  letter-spacing: -2px;

  span {
    color: ${({ theme }) => theme.colors.primary};
    text-shadow: 0 0 20px ${({ theme }) => theme.colors.primary};
  }
`;

const HeroDesc = styled.p`
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 600px;
  margin: 0 auto 50px;
  line-height: 1.8;
`;

const HeroButton = styled(Button)`
  && {
    background-color: transparent;
    color: ${({ theme }) => theme.colors.primary};
    padding: 15px 40px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 4px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 1rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.3s ease;
    box-shadow: 0 0 10px rgba(255, 26, 26, 0.2);

    &:hover {
      background-color: rgba(255, 26, 26, 0.1);
      box-shadow: 0 0 20px ${({ theme }) => theme.colors.primary};
      transform: translateY(-2px);
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      width: 100%;
      padding: 12px 20px;
    }
  }
`;

const Hero = () => {
  const [text, setText] = React.useState("");
  const fullText = "Building the Future";

  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <HeroSection>
      <ContentWrapper>
        <FadeInSection delay={200} direction="up">
          <HeroTitle>
            {text}
            <span>|</span>
            <br />
            Line by Line
          </HeroTitle>
        </FadeInSection>
        <FadeInSection delay={400} direction="up">
          <HeroDesc>
            I create scalable React applications and advanced AI systems.
            Merging clean code with intelligent design for the next generation
            of web technology.
          </HeroDesc>
        </FadeInSection>
        <FadeInSection delay={600} direction="up">
          <HeroButton variant="outlined" href="#projects">
            Explore Work
          </HeroButton>
        </FadeInSection>
      </ContentWrapper>
    </HeroSection>
  );
};

export default Hero;
