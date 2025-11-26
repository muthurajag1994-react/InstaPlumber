"use client"
import { useState } from "react"
import { Box, Typography } from "@mui/material"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
const faqs = [
  {
    q: "How can I verify that InstaPlumbers are reliable?",
    a: "All our plumbers are vetted, reviewed, and rated by real customers. We only work with trusted, experienced professionals."
  },

  {
    q: "Are your plumbers registered with Gas Safe (CORGI)?",
    a: "Yes, all our plumbers are Gas Safe registered and certified to work safely on gas appliances."
  },

  {
    q: "Do your plumbers have insurance?",
    a: "Yes, every plumber is fully insured for your safety and peace of mind."
  },

  {
    q: "How much do your plumbers cost?",
    a: "Our pricing is transparent. Costs depend on the job type and urgency, and you'll always see the rate before booking."
  },

  {
    q: "Do you charge a call-out fee?",
    a: "No, we do not charge a call-out fee. You only pay for the work that gets done."
  }
]


export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
 <Box sx={{ pt: 3, pb: 8 }}>


      {/* SMALL TAG */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
        <Box
          sx={{
            px: 2,
            py: 0.5,
            fontSize: 12,
            borderRadius: "20px",
            border: "1px solid #333",
            color: "#333",
          }}
        >
          FAQ
        </Box>
      </Box>

      {/* HEADING */}
      <Typography variant="h4" align="center" sx={{ fontWeight: 700, color: "#0d1a33", mb: 1 }}>
        Frequently Asked Questions
      </Typography>

      {/* SUB TEXT */}
      <Typography
        align="center"
        sx={{
          color: "#64748b",
          maxWidth: 600,
          mx: "auto",
          mb: 5,
          fontSize: 15,
        }}
      >
        We've the answer the most common questions to help you <br />
        book with confidence.
      </Typography>

      {/* FAQ LIST */}
      <Box
        sx={{
          width: "100%",
          maxWidth: { xs: "100%", md: 1000 },
          mx: "auto",
          px: 2,
        }}
      >

        {faqs.map((f, i) => (
          <Box key={i} sx={{ mb: 3 }}>
            {/* QUESTION ROW */}
            <Box
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 17 }}>
                {f.q}
              </Typography>

              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  backgroundColor: "#f1f1f1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "0.3s",
                  transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                <ExpandMoreIcon sx={{ fontSize: 22, color: "#333" }} />
              </Box>

            </Box>

            {/* ANSWER */}
            {openIndex === i && (
              <Typography sx={{ mt: 1, color: "#475569", fontSize: 15, lineHeight: 1.6 }}>
                {f.a}
              </Typography>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
