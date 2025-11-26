"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import { useState } from "react";
//import LogoImg from "../assets/logo1.svg";
//import LogoImg from "../../../public/assets/logo1.svg"
import Image from "next/image";
const menuItems = ["Home", "How It Works", "Services", "FAQs", "Contact"];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid #e6eefb",
          py: 1.5,
          backgroundColor: "#fff",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Logo */}
            <Box sx={{ display: "flex", alignItems: "center", pl: 3 }}>
         <Image src="/assets/logo1.svg" alt="InstaPlumber" height={40} width={120} />
            </Box>

            {/* Desktop Section */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                flex: 1,
                alignItems: "center",
                justifyContent: "space-between",
                ml: 25
              }}
            >
              {/* Menu Items - Moved Left */}
              <Box sx={{ display: "flex", gap: 3 }}>
                {menuItems.map((item) => (
                  <Box
                    key={item}
                    onClick={() => setActiveMenu(item)}
                    sx={{
                      cursor: "pointer",
                      fontWeight: activeMenu === item ? 700 : 500,
                      color: activeMenu === item ? "var(--brand, #0066ff)" : "#333",
                      transition: "0.2s",
                      "&:hover": {
                        color: "var(--brand, #0066ff)",
                      },
                    }}
                  >
                    {item}
                  </Box>
                ))}
              </Box>

              {/* Contact Us Button - Right Side (Same Position) */}
              <Button
                variant="outlined"
                sx={{
                  borderColor: "var(--brand, #0066ff)",
                  color: "var(--brand, #0066ff)",
                  px: 3,
                  py: 0.8,
                  textTransform: "none",
                }}
              >
                Contact Us
              </Button>
            </Box>

            {/* Mobile Menu Icon */}
            <IconButton sx={{ display: { md: "none" } }} onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: 2 }}>
          <List>
            {menuItems.map((text) => (
              <ListItemButton
                key={text}
                onClick={() => {
                  setActiveMenu(text);
                  setOpen(false);
                }}
              >
                {text}
              </ListItemButton>
            ))}
          </List>

          <Button
            fullWidth
            variant="outlined"
            sx={{
              borderColor: "var(--brand, #0066ff)",
              color: "var(--brand, #0066ff)",
              textTransform: "none",
              mt: 2,
            }}
          >
            Contact Us
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
