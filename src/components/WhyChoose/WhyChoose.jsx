"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Image from "next/image";

export default function WhyChoose() {
    return (
        <Box sx={{ width: "100vw", mx: "auto", overflow: "hidden" }}>
            <Grid
                container
                sx={{
                    width: "100%",
                    m: 0,
                    flexWrap: { xs: "wrap", md: "nowrap" },
                }}
            >
                {/* LEFT SECTION (No hide, only BG removed on mobile) */}
                <Grid
                    item
                    sx={{
                        flex: { xs: "1 1 100%", md: "1 1 33%" },
                        maxWidth: { xs: "100%", md: "33%" },

                        // 🔥 Background only removed on mobile
                        backgroundColor: { xs: "transparent", md: "#07263D" },

                        p: { xs: 4, md: 6 },

                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",

                        // 🔥 Keep readable text color always
                        color: "#fff",
                        textAlign: { xs: "center", md: "left" },
                    }}
                >
                    {/* 🔥 ALWAYS VISIBLE TEXT */}
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            lineHeight: 1.3,
                            color: { xs: "#000", md: "#fff" },
                        }}
                    >
                        Why Choose<br />InstaPlumbers?
                    </Typography>

                    {/* Desktop Learn More */}
                    <Box
                        sx={{
                            display: { xs: "none", md: "inline-block" },
                            px: 3,
                            py: 1,
                            mt: 2,
                            backgroundColor: "#008CFF",
                            borderRadius: 2,
                            cursor: "pointer",
                            fontSize: 14,
                            width: "fit-content",
                        }}
                    >
                        Learn More
                    </Box>
                </Grid>

                {/* RIGHT SECTION */}
                <Grid
                    item
                    sx={{
                        flex: { xs: "1 1 100%", md: "1 1 66%" },
                        maxWidth: { xs: "100%", md: "66%" },

                        backgroundColor: "#008CFF",
                        color: "#fff",

                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",

                        py: { xs: 4, md: 6 },
                    }}
                >
                    {/* FEATURES */}
                    <Grid
                        container
                        sx={{
                            width: "100%",
                            flexWrap: { xs: "wrap", md: "nowrap" },
                            justifyContent: "space-between",
                            textAlign: "center",
                        }}
                    >
                        {[
                            { src: "/assets/Min. 5 Years  Experience.svg", text: <>Min. 5 Years<br />Experience</> },
                            { src: "/assets/Vetted & Verified.svg", text: <>Vetted & <br />Verified</> },
                            { src: "/assets/Fully  Insured.svg", text: <>Fully <br />Insured</> },
                        ].map((item, index) => (
                            <Grid
                                key={index}
                                item
                                sx={{
                                    flex: { xs: "0 0 33.33%", md: "1 1 33%" },  // ⭐ Fix: all 3 stay in one row on small screens
                                    maxWidth: { xs: "33.33%", md: "33%" },      // ⭐ Fix: force 3 columns on mobile also
                                    mb: { xs: 3, md: 0 },
                                    textAlign: "center",
                                }}
                            >
                                <Box
                                    sx={{
                                        p: 2,
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",   // ⭐Centers image horizontally
                                        justifyContent: "center",
                                        textAlign: "center",    // ⭐Centers text
                                    }}
                                >
                                    <Image src={item.src} width={50} height={50} alt={item.text} />
                                    <Typography sx={{ mt: 1, fontWeight: 600 }}>
                                        {item.text}
                                    </Typography>
                                </Box>

                            </Grid>
                        ))}
                    </Grid>

                    {/* MOBILE Learn More (Same blue always) */}
                    <Box
                        sx={{
                            display: { xs: "inline-block", md: "none" },
                            mt: 4,
                            px: 3,
                            py: 1.5,
                            backgroundColor: "#008CFF",
                            color: "#fff",
                            borderRadius: 2,
                            cursor: "pointer",
                            fontSize: 14,
                            textAlign: "center",
                        }}
                    >
                        Learn More
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}
