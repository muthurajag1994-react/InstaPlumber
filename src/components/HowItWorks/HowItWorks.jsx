"use client"

import Image from "next/image"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"

export default function HowItWorks() {
  const steps = [
    {
      title: "Select Your Issue",
      desc: "Choose the plumbing problem you’re facing—leaks, clogs, heating, or anything else.",
      img: "/assets/1.svg",
    },
    {
      title: "View Upfront Pricing",
      desc: "Get instant, transparent pricing with no hidden charges.",
      img: "/assets/2.svg",
    },
    {
      title: "Book Instantly",
      desc: "Confirm your booking and get matched with a nearby trusted plumber.",
      img: "/assets/3.svg",
    },
    {
      title: "Track in Real-Time",
      desc: "Watch your plumber’s live location as they head to your doorstep.",
      img: "/assets/4.svg",
    },
  ]

  return (
    <Box
      sx={{
        pt: { xs: 1, md: 1 },
        pb: { xs: 1, md: 3},
      
      }}
    >

      <Container maxWidth="lg">
        {/* Small Rounded Heading */}
        {/* Tiny Section Badge */}
        {/* Tiny Section Badge */}
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography
            sx={{
              px: 1.4,               // smaller padding
              py: 0.2,               // thinner height
              mb: { xs: 2, md: 3 },
              fontSize: { xs: 10, md: 11 },  // smaller text
              fontWeight: 500,       // softer weight
              border: "1px solid #555", // lighter black border
              borderRadius: "50px",
              textTransform: "uppercase",
              color: "#555",         // lighter black text
              letterSpacing: 0.6,
            }}
          >
            How It Works
          </Typography>
        </Box>


        {/* Heading */}
        <Typography
          variant="h2"
          align="center"
          sx={{ mb: { xs: 4, md: 6 }, fontWeight: 700 }}
        >
          We’re like Uber — but for plumbers. <br />
          Simple, fast, and reliable.
        </Typography>

        {/* Line + Steps */}
        <Box sx={{ position: "relative", pb: { xs: 4, md: 8 } }}>

          {/* Horizontal line on Desktop (shortened) */}
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 55,
              left: "10%",       // <--- shorter line start
              right: "10%",      // <--- shorter line end
              height: 4,
            background: "#eceef5",   
            }}
          />

          {/* Vertical line on Mobile */}
          <Box
            sx={{
              display: { xs: "block", md: "none" },
              position: "absolute",
              top: 105,
              bottom: 0,
              left: "50%",
              width: 4,
              transform: "translateX(-50%)",
              background: "#eceef5",   // 👈 lighter line
            }}
          />


          <Grid container spacing={2} alignItems="center" justifyContent="center">
            {steps.map((step, i) => (
              <Grid
                key={i}
                item
                xs={12}
                md={3}
                sx={{
                  textAlign: "center",
                  maxWidth: "100%",
                }}
              >
                {/* Icon */}
                <Box sx={{ mb: 2, mx: "auto", width: 100, height: 100, position: "relative" }}>
                  <Image
                    src={step.img}
                    alt=""
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>

                {/* Title + Description WITH fixed height for alignment */}
                <Box sx={{ minHeight: 120 }}>   {/* <--- Equal space for each column */}
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {step.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 14,
                      color: "text.secondary",
                      mx: "auto",
                      maxWidth: 220,
                      wordBreak: "break-word",
                    }}
                  >
                    {step.desc}
                  </Typography>
                </Box>

              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}
