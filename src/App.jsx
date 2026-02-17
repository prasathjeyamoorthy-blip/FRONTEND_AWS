import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Personality from "./components/Personality";
import Contact from "./components/Contact";
import ScrollProgress from "./components/ScrollProgress";
import styled from "styled-components";

const AppContainer = styled.div`
  width: 100%;
  min-height: 100vh;
`;

const MainContent = styled.main`
  display: flex;
  flex-direction: column;
`;

function App() {
  return (
    <AppContainer>
      <ScrollProgress />
      <Navbar />
      <MainContent>
        <Hero />
        <Services />
        <About />
        <Skills />
        <Projects />
        <Personality />
        <Contact />
      </MainContent>
    </AppContainer>
  );
}

export default App;
