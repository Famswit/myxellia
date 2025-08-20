import { Card, Typography, Box } from "@mui/material";

interface PropertyCardProps {
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor?:
    | "primary"
    | "secondary"
    | "error"
    | "warning"
    | "info"
    | "success";
}

export default function PropertyCard({
  image,
  title,
  subtitle,
}: PropertyCardProps) {
  return (
    <Card
      sx={{
        width: "418px",
        height: "286px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        src={image}
        alt={title}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          p: 2,
        }}
      >
        <Box>
          <Typography
            variant="body2"
            sx={{
              color: "white",
              fontWeight: 500,
              mb: 0.5,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {subtitle}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "white",
              fontWeight: 600,
              lineHeight: 1.2,
              mb: 1,
            }}
          >
            {title}
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 0.5,
              justifyContent: "center",
              mt: 1,
            }}
          >
            {[0, 1, 2].map((index) => (
              <Box
                key={index}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor:
                    index === 0 ? "white" : "rgba(255,255,255,0.5)",
                  cursor: "pointer",
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    backgroundColor: "white",
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
