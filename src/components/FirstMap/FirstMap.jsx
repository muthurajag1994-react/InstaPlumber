"use client";

import Image from "next/image";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function FirstMap() {
    return (
        <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
          <Grid container spacing={4} justifyContent="center">
  {/* Map Image */}
  <Grid
    item
    xs={12}
    md={6}
    sx={{
      display: "flex",
      justifyContent: "center", // horizontal center
      alignItems: "center",     // vertical center
      height: "100%",
    }}
  >
    <Box
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 600,        // optional max width
        height: { xs: 200, md: 300 },
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <Image
        src="/assets/map1.png"
        alt="Map"
        width={600}
        height={400}
        style={{
          width: "100%",
          height: "100%",      // fill the Box
          objectFit: "cover",
          borderRadius: "8px",
        }}
        priority
      />
    </Box>
  </Grid>

  {/* Blue Info Card */}
  <Grid
    item
    xs={12}
    md={6}
    sx={{
      display: "flex",
      justifyContent: "center", // horizontal center
      alignItems: "center",     // vertical center
      height: "100%",
    }}
  >
    <Card
      sx={{
        backgroundColor: "#1976d2",
        color: "#fff",
        borderRadius: 2,
        width: "100%",
        maxWidth: 600,            // optional max width
        height: { xs: 200, md: 300 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        p: 3,
      }}
    >
      <CardContent sx={{ p: 0 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Call an InstaPlumber <br></br> Now
        </Typography>
        <Typography variant="body1" gutterBottom>
          We have local plumbers near you—ready to assist 24/7, day or night.
        </Typography>
        <Button
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "#fff",
            color: "#1976d2",
            textTransform: "none",
            "&:hover": { backgroundColor: "#f0f0f0" },
            width: "fit-content",
          }}
        >
          CALL A PLUMBER NOW
        </Button>
      </CardContent>
    </Card>
  </Grid>
</Grid>

        </Box>
    );
}
