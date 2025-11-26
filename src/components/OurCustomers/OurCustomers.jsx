"use client"

import { Box, Typography } from "@mui/material"
import Image from "next/image"

const testimonials = [
    {
        text: "Was here in under 15 minutes to fix my leak at midnight!",
        name: "Sarah, Shoreditch",
        role: "CLIENT, USA",
        img: "/assets/client 1.png",
    },
    {
        text: "I booked online and my boiler was repaired in an hour. Impressive response time!",
        name: "Arnold Wilson",
        role: "CLIENT, USA",
        img: "/assets/client 2.png",
    },
]

export default function OurCustomers() {
    return (
        <Box sx={{ py: 8, px: { xs: 2, md: 28 } }}>


            {/* SMALL TAG */}
            <Box
                sx={{
                    display: "inline-block",
                    px: 2,
                    py: 0.5,
                    borderRadius: "20px",
                    border: "1px solid #333",
                    color: "#333",
                    fontSize: 12,
                    mb: 1,
                }}
            >
                TESTIMONIALS
            </Box>

            {/* TITLE + BUTTONS */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 4,
                }}
            >
                <Typography
                    variant="h4"
                    sx={{ fontWeight: 700, color: "#0d1a33" }}
                >
                    What Our Customers Say
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                    <Box
                        sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            backgroundColor: "#001C35",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            fontWeight: 700,
                        }}
                    >
                        &lt;
                    </Box>
                    <Box
                        sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            backgroundColor: "#001C35",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            fontWeight: 700,
                        }}
                    >
                        &gt;
                    </Box>
                </Box>
            </Box>

            {/* TESTIMONIAL CARDS */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                    gap: 4,
                }}
            >
                {testimonials.map((t, i) => (
                    <Box
                        key={i}
                        sx={{
                            backgroundColor: "#eef4fb",
                            borderRadius: 3,
                            p: 3,
                            position: "relative",
                            minHeight: 220,
                        }}
                    >
                        {/* QUOTE ICON */}
                        <Typography
                            sx={{
                                fontSize: 50,
                                color: "#1d73e8",
                                fontWeight: "bold",
                                mb: 1,
                            }}
                        >
                            ”
                        </Typography>

                        {/* TEXT */}
                        <Typography
                            sx={{
                                fontSize: 16,
                                color: "#0d1a33",
                                lineHeight: 1.6,
                                mb: 3,
                            }}
                        >
                            {t.text}
                        </Typography>

                        {/* NAME & ROLE */}
                        <Typography sx={{ fontWeight: 600 }}>
                            {t.name}
                        </Typography>
                        <Typography sx={{ fontSize: 12, color: "gray" }}>
                            {t.role}
                        </Typography>

                        {/* PROFILE IMAGE */}
                        <Box
                            sx={{
                                position: "absolute",
                                bottom: 16,
                                right: 16,
                                width: 48,
                                height: 48,
                                borderRadius: "50%",
                                overflow: "hidden",
                            }}
                        >
                            <Image
                                src={t.img}
                                alt="profile"
                                width={48}
                                height={48}
                                style={{ objectFit: "cover" }}
                            />
                        </Box>
                    </Box>
                ))}
            </Box>

            {/* LOGO ROW (OPTIONAL — MATCH YOUR SCREENSHOT) */}
            <Box
                sx={{
                    mt: 8,
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 10,
                    py: 4,
                    borderTop: "1px solid #eee",
                }}
            >
                <Image src="/assets/image 4.png" alt="logo4" width={100} height={60} />
                <Image src="/assets/image3.png" alt="logo3" width={100} height={60} />
                   <Image src="/assets/image 2.png" alt="logo2" width={100} height={60} />
                <Image src="/assets/image 1.png" alt="logo1" width={100} height={60} />
             
                <Image src="/assets/image3.png" alt="logo3" width={100} height={60} />
            </Box>

        </Box>
    )
}
