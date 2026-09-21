import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import giftImage from "../modules/gifts.png";
import logo from "../jharkhandimage/BiZhar Heritage logo .png";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaGift, FaHeart, FaStar } from "react-icons/fa";

const MotionBox = motion(Box);

const GiftingCard = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 }, px: { xs: 2, sm: 3, md: 4 } }}>

      <MotionBox
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        sx={{
          width: "100%",
          borderRadius: { xs: "20px", md: "28px" },
          overflow: "hidden",
          position: "relative",
          background: "linear-gradient(135deg, #FFFFFF 0%, #FFFDF8 45%, #FAF2E6 100%)",
          border: "1px solid rgba(217, 119, 6, 0.18)",
          boxShadow: "0 18px 50px rgba(184, 85, 14, 0.09), 0 4px 16px rgba(0,0,0,0.03)",
        }}
      >
        {/* Ambient Decorative Glows */}
        <Box
          sx={{
            position: "absolute",
            width: { xs: 260, md: 420 },
            height: { xs: 260, md: 420 },
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(251, 191, 36, 0.35) 0%, rgba(249, 115, 22, 0.12) 50%, transparent 70%)",
            right: { xs: -60, md: -40 },
            top: { xs: -60, md: -60 },
            filter: "blur(45px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184, 85, 14, 0.08) 0%, transparent 70%)",
            left: -80,
            bottom: -80,
            filter: "blur(50px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <Grid
          container
          alignItems="center"
          sx={{
            position: "relative",
            zIndex: 1,
            p: { xs: 3, sm: 4, md: 5, lg: 6 },
          }}
        >
          {/* LEFT CONTENT */}
          <Grid size={{ xs: 12, md: 6.5 }}>
            <MotionBox
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Header: Logo & Badge */}
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: { xs: 1.5, sm: 2 },
                  mb: 2.5,
                }}
              >
                <Box
                  component="img"
                  src={logo}
                  alt="BiZhar Heritage"
                  sx={{
                    height: { xs: 36, sm: 42, md: 48 },
                    width: "auto",
                    objectFit: "contain",
                  }}
                />
                <Chip
                  icon={<FaGift style={{ color: "#B8550E", fontSize: "0.85rem" }} />}
                  label="GIFTING MADE EASY"
                  size="small"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: "2px",
                    fontSize: { xs: "0.7rem", sm: "0.75rem" },
                    textTransform: "uppercase",
                    color: "#8B3E05",
                    bgcolor: "rgba(184, 85, 14, 0.08)",
                    border: "1px solid rgba(184, 85, 14, 0.2)",
                    py: 1.8,
                    px: 0.8,
                    borderRadius: "20px",
                  }}
                />
              </Box>

              {/* Title */}
              <Typography
                component="h2"
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 600,
                  fontSize: {
                    xs: "1.9rem",
                    sm: "2.5rem",
                    md: "2.9rem",
                    lg: "3.2rem",
                  },
                  lineHeight: 1.15,
                  color: "#993C00",
                  letterSpacing: "-0.5px",
                }}
              >
                Artisan Accessories at just{" "}
                <Box
                  component="span"
                  sx={{
                    color: "#1A1A1A",
                    fontWeight: 700,
                    fontStyle: "italic",
                    whiteSpace: "nowrap",
                    display: "inline-block",
                    textDecoration: "underline",
                    textDecorationColor: "#F59E0B",
                    textUnderlineOffset: "6px",
                  }}
                >
                  ₹199
                </Box>
              </Typography>

              {/* Description */}
              <Typography
                sx={{
                  mt: 2,
                  color: "#5C5248",
                  lineHeight: 1.75,
                  fontSize: { xs: "0.95rem", sm: "1.05rem" },
                  maxWidth: 520,
                  fontWeight: 400,
                }}
              >
                Handcrafted with love by artisans across India. Perfect little gifts that carry a beautiful story without breaking the bank.
              </Typography>

              {/* Badges / Highlights */}
              <Stack
                direction="row"
                spacing={1.5}
                flexWrap="wrap"
                useFlexGap
                sx={{ mt: 2.5 }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "#78350F", fontSize: "0.85rem", fontWeight: 600 }}>
                  <FaStar style={{ color: "#F59E0B", fontSize: "0.85rem" }} /> 100% Authentic Handcraft
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "#78350F", fontSize: "0.85rem", fontWeight: 600 }}>
                  <FaHeart style={{ color: "#EF4444", fontSize: "0.85rem" }} /> Gift Ready Packing
                </Box>
              </Stack>

              {/* Call to Action Button */}
              <Box sx={{ mt: { xs: 3, sm: 4 }, pb: { xs: 1, md: 0 } }}>
                <Button
                  variant="contained"
                  onClick={() => navigate("/all-products")}
                  endIcon={<FaArrowRight style={{ fontSize: "0.9rem" }} />}
                  sx={{
                    px: { xs: 4, sm: 5 },
                    py: { xs: 1.4, sm: 1.6 },
                    borderRadius: "50px",
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: { xs: "0.95rem", sm: "1.02rem" },
                    color: "#FFFFFF",
                    background: "linear-gradient(90deg, #EA580C 0%, #D97706 100%)",
                    boxShadow: "0 10px 25px rgba(234, 88, 12, 0.35)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      background: "linear-gradient(90deg, #C2410C 0%, #B45309 100%)",
                      transform: "translateY(-3px)",
                      boxShadow: "0 14px 32px rgba(234, 88, 12, 0.45)",
                    },
                  }}
                >
                  Shop Gifting
                </Button>
              </Box>
            </MotionBox>
          </Grid>

          {/* RIGHT GIFT IMAGE */}
          <Grid
            size={{ xs: 12, md: 5.5 }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: { xs: 4, md: 0 },
            }}
          >
            <MotionBox
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              animate={{
                y: [-7, 7, -7],
              }}
              transition={{
                opacity: { duration: 0.8 },
                scale: { duration: 0.8 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                py: { xs: 1, md: 2 },
              }}
            >
              <Box
                component="img"
                src={giftImage}
                alt="Heritage Gift Box"
                sx={{
                  width: "100%",
                  maxWidth: {
                    xs: 240,
                    sm: 300,
                    md: 360,
                    lg: 400,
                  },
                  height: "auto",
                  maxHeight: {
                    xs: 280,
                    sm: 340,
                    md: 400,
                  },
                  objectFit: "contain",
                  filter: "drop-shadow(0px 16px 28px rgba(0,0,0,0.18))",
                  display: "block",
                }}
              />
            </MotionBox>
          </Grid>
        </Grid>
      </MotionBox>
    </Container>
  );
};

export default GiftingCard;