import React, { useState, useEffect } from "react";
import {
  AppBar,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import styled from "styled-components";

const StyledAppBar = styled(AppBar)`
  && {
    background: ${({ $scrolled }) =>
      $scrolled ? "rgba(10, 10, 10, 0.85)" : "transparent"};
    box-shadow: ${({ theme, $scrolled }) =>
      $scrolled ? "0 4px 30px rgba(0, 0, 0, 0.1)" : "none"};
    transition: all 0.3s ease;
    padding: ${({ $scrolled }) => ($scrolled ? "10px 0" : "20px 0")};
    backdrop-filter: ${({ $scrolled }) => ($scrolled ? "blur(12px)" : "none")};
    border-bottom: ${({ $scrolled }) =>
      $scrolled ? "1px solid rgba(255, 26, 26, 0.2)" : "1px solid transparent"};
  }
`;

const NavContainer = styled(Container)`
  display: flex !important;
  justify-content: space-between;
  align-items: center;
`;

const Brand = styled.a`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: 800;
  font-size: 1.8rem;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;

  span {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 2rem;
    line-height: 0;
    transform: translateY(-2px);
    text-shadow: 0 0 10px ${({ theme }) => theme.colors.primary};
  }
`;

const NavLinks = styled.div`
  display: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    gap: 40px;
    align-items: center;
  }
`;

const NavLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  position: relative;
  transition: all 0.3s ease;
  letter-spacing: 0.5px;

  &::after {
    content: "";
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -4px;
    left: 0;
    background-color: ${({ theme }) => theme.colors.primary};
    transition: width 0.3s ease;
    box-shadow: 0 0 8px ${({ theme }) => theme.colors.primary};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    text-shadow: 0 0 8px ${({ theme }) => theme.colors.primary};

    &::after {
      width: 100%;
    }
  }
`;

const MobileMenuButton = styled(IconButton)`
  && {
    color: ${({ theme }) => theme.colors.text};
    display: flex;

    @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
      display: none;
    }
  }
`;

const StyledDrawer = styled(Drawer)`
  .MuiPaper-root {
    width: 100%;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <StyledAppBar position="fixed" elevation={0} $scrolled={scrolled}>
        <NavContainer>
          <Brand href="#">
            DEVA<span>.</span>
          </Brand>

          <NavLinks>
            {navItems.map((item) => (
              <NavLink key={item.name} href={item.href}>
                {item.name}
              </NavLink>
            ))}
          </NavLinks>

          <MobileMenuButton onClick={handleDrawerToggle}>
            <MenuIcon fontSize="large" />
          </MobileMenuButton>
        </NavContainer>
      </StyledAppBar>

      <StyledDrawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
      >
        <IconButton
          onClick={handleDrawerToggle}
          sx={{
            position: "absolute",
            top: 20,
            right: 20,
            color: (theme) => theme.colors?.text || "#fff",
          }}
        >
          <CloseIcon fontSize="large" />
        </IconButton>
        <List>
          {navItems.map((item) => (
            <ListItem
              button
              key={item.name}
              component="a"
              href={item.href}
              onClick={handleDrawerToggle}
              sx={{ justifyContent: "center", textAlign: "center" }}
            >
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{
                  variant: "h4",
                  style: { fontWeight: 700 },
                }}
              />
            </ListItem>
          ))}
        </List>
      </StyledDrawer>
    </>
  );
};

export default Navbar;
