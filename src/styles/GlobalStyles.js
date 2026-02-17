import { createGlobalStyle } from "styled-components";
import bgImage from "../assets/background.jpeg";

const GlobalStyles = createGlobalStyle`
  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: ${({ theme }) => theme.colors.background};
    background-image: url(${bgImage});
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    background-repeat: no-repeat;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
    padding: 0;
    font-family: ${({ theme }) => theme.fonts.primary};
    line-height: 1.6;
    overflow-x: hidden;
    position: relative;

    &::before {
      content: "";
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7); /* Dark overlay for readability */
      z-index: -1;
    }
  }

  ::selection {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  h1, h2, h3, h4, h5, h6 {
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 20px;
    font-weight: 700;
  }

  p {
    margin-bottom: 15px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  a {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.primary};
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      color: ${({ theme }) => theme.colors.secondary};
    }
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.background};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.secondary};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.primary};
  }

  @keyframes ambientPulse {
    0% {
      opacity: 0.3;
      transform: translate(-50%, -50%) scale(0.8);
    }
    50% {
      opacity: 0.5;
      transform: translate(-50%, -50%) scale(1.1);
    }
    100% {
      opacity: 0.3;
      transform: translate(-50%, -50%) scale(0.8);
    }
  }

  section {
    padding: 80px 0;
    position: relative;
    z-index: 1;
    overflow: hidden; /* Contain the glow */

    &::before {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 120%;
      height: 120%;
      background: radial-gradient(
        circle, 
        rgba(255, 26, 26, 0.05) 0%, 
        rgba(255, 26, 26, 0.01) 40%, 
        transparent 70%
      );
      z-index: -1;
      animation: ambientPulse 10s ease-in-out infinite;
      pointer-events: none;
    }
    
    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      padding: 60px 20px; /* Min 20px horizontal padding */
    }
  }
`;

export default GlobalStyles;
