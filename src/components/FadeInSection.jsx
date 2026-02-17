import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";

const FadeWrapper = styled.div`
  opacity: ${({ $isVisible }) => ($isVisible ? 1 : 0)};
  transform: ${({ $isVisible, $direction }) => {
    if ($isVisible) return "translate(0, 0)";
    switch ($direction) {
      case "up":
        return "translateY(40px)";
      case "down":
        return "translateY(-40px)";
      case "left":
        return "translateX(-40px)";
      case "right":
        return "translateX(40px)";
      default:
        return "translateY(40px)";
    }
  }};
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
  transition-delay: ${({ $delay }) => $delay}ms;
  will-change: opacity, transform;
`;

const FadeInSection = ({ children, delay = 0, direction = "up" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Toggle visibility based on intersection status
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 },
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <FadeWrapper
      ref={domRef}
      $isVisible={isVisible}
      $delay={delay}
      $direction={direction}
    >
      {children}
    </FadeWrapper>
  );
};

export default FadeInSection;
