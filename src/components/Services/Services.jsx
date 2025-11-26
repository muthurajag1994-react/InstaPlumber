"use client"

import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardMedia from "@mui/material/CardMedia"

const services = [
  {
    title: "Plumbing",
    desc: "Fixing everything from dripping taps to major pipe bursts and blocked toilets—fast and reliable.",
    img: "/assets/Plumbing.png",
    iconImg: "/assets/Plumbing1.svg",
  },
  {
    title: "Drainage",
    desc: "We clear blocked drains, overflowing systems, and bad smells with expert care and modern tools.",
    img: "/assets/Drainage.png",
    iconImg: "/assets/Drainage2.svg",
  },
  {
    title: "Heating",
    desc: "Expert repairs and installations for radiators, boilers, and central heating systems to keep your home warm.",
    img: "/assets/Heating.png",
    iconImg: "/assets/Heating3.svg",
  },
]

export default function Services() {
  return (
    <Box sx={{ py: 5, backgroundColor: "#f5f7fa" }}>
      <Container maxWidth="lg">
        <Typography variant="h2" align="center" sx={{ mb: 6, fontWeight: 700 }}>
          Our Core Services
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {services.map((s, i) => (
            <Grid
              item
              key={i}
              xs={12}
              sm={4}
              md={4}
              lg={4}
              xl={4}
              display="flex"
              justifyContent="center"
            >
              <Card sx={{ borderRadius: 3, boxShadow: 3, overflow: "hidden", maxWidth: 345, width: "100%" }}>



                {/* <CardMedia
                    component="img"
                    height="200"
                    image={s.img}
                    alt={s.title}
                  />

                
                  <Box
                    component="img"
                    src={s.iconImg}
                    alt="icon"
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: 60,
                      height: 60,


                    }}
                  />
               
                </Box> */}
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={s.img}
                    alt={s.title}
                  />

                  {/* Blue slanted bottom bar */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: -12,
                      left: 0,
                      width: 230,
                      height: 13,
                      backgroundColor: "#018bf3",
                      clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)", // right-side slash (/)
                      
                    }}
                  />

                  {/* Icon OVER the image and above the blue bar */}
                  <Box
                    component="img"
                    src={s.iconImg}
                    alt="icon"
                    sx={{
                      position: "absolute",
                      bottom: 0,  // sits exactly above the blue bar
                      left: 0,
                      width: 60,
                      height: 60,
                      objectFit: "contain",
                      zIndex: 10,
                    }}
                  />
                </Box>
                <CardContent>

                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {s.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {s.desc}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ mt: 1, color: "#1976d2", fontWeight: 600, cursor: "pointer" }}
                  >
                    LEARN MORE
                  </Typography>
                </CardContent>

              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
