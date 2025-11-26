"use client"

import { Box, Container, Typography } from "@mui/material"
import CheckBoxIcon from "@mui/icons-material/CheckBox"

export default function MapSection() {
    const locations = [
        "Camden",
        "Islington",
        "Westminster",
        "Haringey",
        "Barnet",
        "Enfield",
        "Hackney",
        "Hammersmith",
    ]

    return (
        <Box sx={{ py: 6, backgroundColor: "#e8eff7" }}>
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
                            src="/assets/map2.png"
                            alt="map"
                            sx={{
                                width: "100%",
                                height: { xs: 260, md: 380 },
                                borderRadius: 3,
                                objectFit: "cover",
                            }}
                        />
                    </Box>

                    {/* RIGHT CONTENT */}
                    <Box
                        sx={{
                            flex: 1,
                            height: { xs: "auto", md: 350 },
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}
                    >
                        <Box>
                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, mb: 2, color: "#0d1a33" }}
                            >
                                Expanding Across London <br /> & Essex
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
                                We’re growing fast—now serving all major boroughs across
                                London and Essex with trusted, on-call plumbers ready
                                to help 24/7.
                            </Typography>

                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                                Central & North London
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                }}
                            >
                                {locations.map((item) => (
                                    <Box
                                        key={item}
                                        sx={{
                                            // RESPONSIVE WIDTHS
                                            width: {
                                                xs: "50%",     // 2 per row on mobile
                                                sm: "33.33%",  // 3 per row on small screens
                                                md: "25%",     // 4 per row on desktop
                                            },
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                            py: 1,
                                        }}
                                    >
                                        <CheckBoxIcon sx={{ color: "#1d73e8", fontSize: 20 }} />
                                        <Typography sx={{ fontSize: 14 }}>{item}</Typography>
                                    </Box>
                                ))}
                            </Box>

                        </Box>

                        <Box sx={{ mt: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                East London
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>
                                South London
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>
                                West London
                            </Typography>
                        </Box>
                    </Box>

                </Box>
            </Container>
        </Box>
    )
}
