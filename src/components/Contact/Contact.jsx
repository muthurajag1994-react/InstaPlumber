"use client"

import Image from "next/image"
import { Box, Container, Grid, Typography, Button } from "@mui/material"

export default function FooterSection() {
  return (
    <Box sx={{ background: "#0F2949", color: "white", py: 6 }}>
      <Container maxWidth="lg">
        <Grid container spacing={6}>

          {/* LEFT — LOGO + INFO */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 3 }}>
              <Image src="/assets/logo2.svg" alt="InstaPlumbers Logo" width={170} height={40} />
            </Box>

            <Typography sx={{ fontSize: 14, lineHeight: 1.8, color: "#c8d3e0" }}>
              Created With ❤️ in London<br />
              Registered in England & Wales<br />
              Company No: 99898877<br />
              ICO Registration No: A9876543<br />
              ISO27001 Compliant
            </Typography>

            {/* Social Icons */}
            <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
              <Image src="/assets/fb.svg" width={18} height={18} alt="fb" />
              <Image src="/assets/youtube.svg" width={18} height={18} alt="yt" />
              <Image src="/assets/instagram.png" width={18} height={18} alt="insta" />
              <Image src="/assets/x.svg" width={18} height={18} alt="x" />
            </Box>
          </Grid>

          {/* RIGHT SIDE 8 COLUMN */}
          <Grid item xs={12} md={8}>

            {/* 🔹 FIRST ROW (7 + 5 SPLIT) */}
            <Grid container>

              {/* 🟦 LEFT PART (text) */}
              <Grid item xs={12} md={7}>
                <Typography sx={{ fontSize: 24, fontWeight: 700, mb: 1 }}>
                  Need a Plumber Right Now?
                </Typography>

                <Typography sx={{ color: "#c8d3e0", fontSize: 14, mb: { xs: 2, md: 0 }, lineHeight: 1.7 }}>
                  We’ve got professionals on-call 24/7 across London.<br />
                  Get fast, affordable plumbing help today.
                </Typography>
              </Grid>

              {/* 🟥 RIGHT PART (buttons) */}
              <Grid
                item
                xs={12}
                md={5}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: { xs: "flex-start", md: "flex-end" },
                  gap: 2,
                  marginLeft:"50px"
                }}
              >
                <Button
                  sx={{
                    background: "#0F2949",
                    color: "white",
                    px: 2.5,
                    py: 1,
                    borderRadius: "20px",
                    textTransform: "none",
                    fontWeight: 600,
                    display: "flex",
                 border: "2px solid white",
                    gap: 1,
                    "&:hover": { background: "#14365f" },
                  }}
                >
                  <Image src="/assets/loacaton.svg" width={16} height={16} alt="loc" />
                  Find a Plumber Near Me
                </Button>

                <Button
                  sx={{
                    background: "white",
                    color: "#0F2949",
                    px: 2,
                    borderRadius: "20px",
                    textTransform: "none",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    "&:hover": { background: "#f0f0f0" },
                  }}
                >
                  <Image src="/assets/call.svg" width={16} height={16} alt="call" />
                  0800-123-4567
                </Button>
              </Grid>

            </Grid>

            {/* DIVIDER */}
            <Box
              sx={{
                mt: 4,
                height: "1px",
                backgroundColor: "#1b3552",
                width: "100%",
                mb:4
              }}
            />

            {/* 🟡 SECOND ROW — LINKS + CONTACT (3 Columns) */}
            <Grid container spacing={20}>
              {/* Useful Links */}
              <Grid item xs={6} sm={4}>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>Useful Links</Typography>
                {["Home", "How It Works", "Services", "Pricing", "FAQs", "Contact"].map((x) => (
                  <Typography
                    key={x}
                    sx={{
                      fontSize: 14,
                      mb: 1,
                      color: "#c8d3e0",
                      cursor: "pointer",
                      "&:hover": { color: "white" },
                    }}
                  >
                    {x}
                  </Typography>
                ))}
              </Grid>

              {/* Legal Links */}
              <Grid item xs={6} sm={4}>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>Legal Links</Typography>
                {[
                  "Privacy & Cookie Policy",
                  "Terms & Conditions",
                  "Service Terms & Conditions",
                  "Complaints Policy",
                  "Other Policy",
                ].map((x) => (
                  <Typography
                    key={x}
                    sx={{
                      fontSize: 14,
                      mb: 1,
                      color: "#c8d3e0",
                      cursor: "pointer",
                      "&:hover": { color: "white" },
                    }}
                  >
                    {x}
                  </Typography>
                ))}
              </Grid>

              {/* Contact */}
              <Grid item xs={12} sm={4}>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>Contact</Typography>
                <Typography sx={{ color: "#c8d3e0", fontSize: 14, lineHeight: 1.7 }}>
                  334 Stamford Street<br />
                  London, SE1 9RQ, UK
                </Typography>
              </Grid>
            </Grid>
            <Box sx={{ textAlign: "center", mt: 6, fontSize: 13, color: "#c8d3e0" }}>
               © MyCompany Name Ltd. All Rights Reserved. </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  )
}
