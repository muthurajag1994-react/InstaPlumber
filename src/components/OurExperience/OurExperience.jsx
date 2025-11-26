"use client"

import { Box, Container, Typography, Button } from "@mui/material"


export default function OurExperience() {
    const features = [
        {
            img: "/assets/Available 247.svg",
            title: "Available 24/7",
            desc: "Plumbing emergencies dont wait, and neither do we",
        },
        {
            img: "/assets/Up-Front, Transparent Pricing.svg",
            title: "Up-Front, Transparent Pricing",
            desc: "No guesswork, no hidden fees",
        },
        {
            img: "/assets/Immediate Response.svg",
            title: "Immediate Response",
            desc: "We respond instantly. Book in seconds and wait with a nearby plumber",
        },

    ]


    return (
        <Box sx={{ py: 6 }}>
            <Container maxWidth="lg">

                {/* MOBILE = column, DESKTOP = row */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "stretch",
                        gap: 6,
                        flexDirection: {
                            xs: "column",  // mobile → stacked
                            sm: "row",     // desktop/tablets → side-by-side
                        }
                    }}
                >

                    {/* LEFT IMAGE */}
                    <Box sx={{ flex: 1 }}>
                        <Box
                            component="img"
                            src="/assets/Our experience.png"
                            alt="map"
                            sx={{
                                width: "100%",
                                height: { xs: 260, md: 420 },
                                borderRadius: 3,
                                objectFit: "cover",
                            }}
                        />
                    </Box>

                    {/* RIGHT CONTENT */}
                    <Box
                        sx={{
                            flex: 1,
                            height: { xs: "auto", md: 420 },
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}
                    >
                        <Box
                            sx={{
                                display: "inline-block",
                                px: 2,
                                py: 0.5,
                                borderRadius: "20px",
                                border: "1px solid #333",   // light black border
                                color: "#333",              // light black text
                                fontSize: 10,
                                fontWeight: 400,
                                letterSpacing: 0.5,
                                backgroundColor: "transparent",
                                width: "fit-content",
                            }}
                        >
                            OUR EXPERIENCE
                        </Box>

                        <Box>
                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, mb: 2, color: "#0d1a33" }}
                            >
                                Why customers love <br /> InstaPlumbers
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#334155",
                                    mb: 3,
                                    maxWidth: 500,
                                    lineHeight: 1.6,
                                    fontSize: 15,
                                }}
                            >
                                We’re build around speed, transperancy and trust - here's<br />
                                Why thousands of londoners choose us:
                            </Typography>


                        </Box>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            {features.map((f, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 2,
                                    }}
                                >
                                    {/* LEFT IMAGE */}
                                    <Box
                                        component="img"
                                        src={f.img}
                                        alt={f.title}
                                        sx={{
                                            width: 50,
                                            height: 50,
                                            objectFit: "contain",
                                        }}
                                    />

                                    {/* RIGHT TEXT */}
                                    <Box>
                                        <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#0d1a33" }}>
                                            {f.title}
                                        </Typography>

                                        <Typography sx={{ color: "#64748b", fontSize: 14, mt: 0.5 }}>
                                            {f.desc}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}

                        </Box>
                        <Button
                            variant="contained"
                            sx={{
                                marginTop: "12px",
                                backgroundColor: "#031a32",
                                borderRadius: "30px",
                                textTransform: "none",

                                width: "fit-content",
                            }}
                        >
                            Book Your Plumber Now
                        </Button>

                    </Box>

                </Box>
            </Container>
        </Box>
    )
}
