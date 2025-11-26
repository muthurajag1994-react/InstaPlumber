"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Image from "next/image";
import WhyChoose from "../WhyChoose/WhyChoose";

export default function Hero() {
  return (
    <>
    <Box sx={{ background: "#fff", pt: 0, pb: { xs: 6, md: 12 }, width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          flexWrap: "nowrap",
          width: "100%",
        }}
      >
        {/* Left content */}
        <Box
          sx={{
            flex: 1,
            minWidth: { sm: 400 }, // minimum width so content doesn't collapse
            maxWidth: { xs: "100%", sm: "50%" },
            px: { xs: 3, sm: 6 },
            ml: { sm: 4 },
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Box
            sx={{
              mb: 2,
              display: "flex",
              alignItems: "center",
              gap: 2,
              justifyContent: { xs: "center", sm: "flex-start" },
              flexWrap: "wrap",
            }}
          >
            <Image
              src="/assets/shower.png"
              alt="Shower Icon"
              width={60}
              height={60}
            />
            <Typography variant="h2" sx={{ color: "#0B3B5B", fontWeight: 800 }}>
              Plumbing Emergency?
            </Typography>
          </Box>

          <Typography variant="h2" sx={{ color: "#007bff", mt: 1, fontWeight: 800 }}>
            Get Help in Minutes.
          </Typography>
          <Typography sx={{ color: "#6c757d", mt: 2 }}>
            Book a trusted plumber,local plumber near you — available 24/7 with instant response and up-friend pricing. No delays. No surprises.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              mt: 4,
              flexWrap: "wrap",
              justifyContent: { xs: "center", sm: "flex-start" },
            }}
          >
            <Button variant="outlined" sx={{ borderColor: "#007bff", color: "#007bff" }}>
              Get Instant Help
            </Button>
            <Button variant="contained" color="primary">
              Book a Plumber Now
            </Button>
          </Box>
        </Box>

        {/* Right image */}
        <Box
          sx={{
            flex: 1,
            display: { xs: "none", sm: "none",md:"block",xl:"block",lg:"block"},
            width: "50%", // ensure it does not overflow
            minWidth: { sm: 300 }, // shrink image but maintain min width
          }}
        >
          <Image
            src="/assets/hero.png"
            alt="Plumber Hero"
            width={720}
            height={420}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
      </Box>
      <WhyChoose/>
    </Box>
  
    </>
  );
}
