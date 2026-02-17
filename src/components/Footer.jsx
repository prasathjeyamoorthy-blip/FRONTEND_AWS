import React from "react";
import styled from "styled-components";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const FooterContainer = styled.footer`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding: 20px;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
`;

const SocialLinks = styled.div`
  display: none; // Hidden on desktop as it's usually valid to have side fixed social links, but standard footer here
  margin-bottom: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    gap: 20px;
  }

  a {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 20px;

    &:hover {
      color: ${({ theme }) => theme.colors.secondary};
    }
  }
`;

const CopyText = styled.p`
  margin: 10px 0 0;
  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
    cursor: pointer;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <SocialLinks>
        <a href="#" aria-label="GitHub">
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/devaprasath-j-957550375"
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
      </SocialLinks>
    </FooterContainer>
  );
};

export default Footer;
