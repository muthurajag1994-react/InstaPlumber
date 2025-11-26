"use client";

import { Box, Grid, Typography, Button } from "@mui/material";
import Image from "next/image";

export default function InstaplumbersBlog() {
    const blogData = [
        {
            img: "/assets/Top 5 Signs You Need a Plumber –  Before It’s Too Late.png",
            date: "16 OCT 2024",
            title: (
                <>
                    Top 5 Signs You Need a Plumber – <br />Before It’s Too Late
                </>
            ),
            category: "PLUMBER",
            author: "ANAIS EMMERICH",
        },
        {
            img: "/assets/Boiler Not Working_ Try These  Quick Fixes First.png",
            date: "16 OCT 2024",
            title: (
                <>
                    Boiler Not Working? Try These <br /> Quick Fixes First
                </>
            ),
            category: "SPECIAL REPAIRS",
            author: "ANAIS EMMERICH",
        },
        {
            img: "/assets/How to Unblock a Drain – Safely and  Effectively.png",
            date: "16 OCT 2024",
            title: (
                <>
                    How to Unblock a Drain – Safely and <br /> Effectively
                </>
            ),
            category: "HANDYMAN",
            author: "MARC RATKE",
        },
    ];

    return (
        <Box sx={{ width: "100%", py: 10 }}>
            {/* Header Section */}
            <Box
                sx={{
                    width: "100%",
                    mb: 5,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    px: { xs: 2, md: 10 },
                    flexWrap: "wrap",
                    gap: 1,
                }}
            >
                <Button
                    variant="outlined"
                    sx={{
                        borderRadius: "20px",
                        textTransform: "none",
                        color: "#0F2949",
                        borderColor: "#0F2949",
                        fontSize: "10px",
                        px: 2,
                    }}
                >
                    RECENT BLOG </Button>

              
                <Button
                    variant="outlined"
                    sx={{
                        borderRadius: "20px",
                        textTransform: "none",
                        color: "#0F2949",
                        borderColor: "#0F2949",
                        fontSize: "13px",
                        px: 2,
                    }}
                >
                    VIEW ALL POST
                </Button>
            </Box>

            {/* Title */}
            <Box sx={{ px: { xs: 2, md: 10 }, mb: 6 }}>
                <Typography
                    sx={{
                        fontSize: { xs: "26px", md: "34px" },
                        fontWeight: 700,
                        color: "#0F2949",
                    }}
                >
                    From the InstaPlumbers Blog
                </Typography>
            </Box>

            {/* Blog Cards */}
            <Grid container spacing={4} sx={{ px: { xs: 2, md: 10 } }}>
                {blogData.map((b, index) => (
                    <Grid item xs={12} md={4} key={index}>
                        <Box
                            sx={{
                                border: "1px solid #eee",
                                borderRadius: "20px",
                                overflow: "hidden",
                                cursor: "pointer",
                                display: "flex",
                                flexDirection: "column",
                                height: "100%",
                                transition: "0.3s",
                                "&:hover": { boxShadow: "0px 4px 20px rgba(0,0,0,0.1)" },
                            }}
                        >
                            {/* Image Section */}
                            <Box sx={{ position: "relative", height: 220 }}>
                                <Image
                                    src={b.img}
                                    alt={b.title}
                                    fill
                                    style={{ objectFit: "cover" }}
                                />

                                {/* Date Badge */}
                                <Box
                                    sx={{
                                        position: "absolute",
                                        bottom: -1,
                                        right: 20,
                                        backgroundColor: "#fff",
                                        borderRadius: "12px",
                                        px: 1.5,
                                        py: 0.8,
                                        fontSize: "12px",
                                        color: "#1d7aedff",
                                        fontWeight: 600,
                                    }}
                                >
                                    {b.date}
                                </Box>
                            </Box>

                            {/* Text Content */}
                            <Box sx={{ p: 3, flexGrow: 1 }}>
                                <Typography
                                    sx={{
                                        fontSize: "18px",
                                        fontWeight: 600,
                                        color: "#0F2949",
                                        mb: 1,
                                    }}
                                >
                                    {b.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: "12px",
                                        fontWeight: 500,
                                        color: "#8896A0",
                                    }}
                                >
                                    {b.category} / {b.author}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Box>

    );
}
