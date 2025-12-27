import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import OpacityIcon from "@mui/icons-material/Opacity";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3498db",
    },
    secondary: {
      main: "#e74c3c",
    },
    warning: {
      main: "#f39c12",
    },
    info: {
      main: "#2980b9",
    },
  },
});

export default function InfoBox({ info }) {
  const HOT_URL =
    "https://images.unsplash.com/photo-1631364758416-d30d8c3a926f?q=80&w=959&auto=format&fit=crop";

  const COLD_URL =
    "https://images.unsplash.com/photo-1642489837709-6d002af8836d?q=80&w=1170&auto=format&fit=crop";

  const RAIN_URL =
    "https://images.unsplash.com/photo-1576600763932-8bda57aa601a?q=80&w=1170&auto=format&fit=crop";

  // decide background image
  const imageUrl =
    info.weather.includes("rain") ||
    info.weather.includes("storm") ||
    info.humidity > 80
      ? RAIN_URL
      : info.temp > 15
      ? HOT_URL
      : COLD_URL;

  // Determine weather icon based on weather condition
  const getWeatherIcon = () => {
    if (info.weather.includes("rain") || info.weather.includes("storm")) {
      return <ThunderstormIcon color="primary" sx={{ fontSize: 40 }} />;
    } else if (info.weather.includes("clear") || info.weather.includes("sun")) {
      return <WbSunnyIcon color="warning" sx={{ fontSize: 40 }} />;
    } else if (info.weather.includes("cloud")) {
      return <WbSunnyIcon color="info" sx={{ fontSize: 40 }} />;
    } else if (info.weather.includes("mist") || info.weather.includes("fog")) {
      return <AcUnitIcon color="info" sx={{ fontSize: 40 }} />;
    } else {
      return <ThermostatIcon color="primary" sx={{ fontSize: 40 }} />;
    }
  };

  // Determine background color based on temperature
  const getBgColor = () => {
    if (info.temp > 30) return "#ff9f43";
    if (info.temp > 20) return "#3498db";
    if (info.temp > 10) return "#2980b9";
    return "#1abc9c";
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md" sx={{ mt: 2 }}>
        <Card
          sx={{
            maxWidth: 700,
            width: "100%",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
            },
          }}
        >
          {/* Weather Image */}
          <CardMedia
            sx={{
              height: { xs: 150, sm: 200 },
              position: "relative",
            }}
            image={imageUrl}
            title="weather image"
          >
            {/* Temperature overlay */}
            <Box
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                backgroundColor: "rgba(255, 255, 255, 0.8)",
                borderRadius: "50%",
                width: 80,
                height: 80,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(5px)",
              }}
            >
              <Typography
                variant="h4"
                component="div"
                sx={{
                  fontWeight: "bold",
                  color: getBgColor(),
                }}
              >
                {Math.round(info.temp)}°C
              </Typography>
            </Box>
          </CardMedia>

          <CardContent
            sx={{
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(10px)",
            }}
          >
            {/* City Name + Icon */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography
                gutterBottom
                variant="h4"
                component="div"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: "#2c3e50",
                  fontWeight: "bold",
                }}
              >
                {info.city}
              </Typography>
              {getWeatherIcon()}
            </Box>

            {/* Weather Description */}
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                mb: 2,
                color: "#7f8c8d",
                textTransform: "capitalize",
                fontWeight: "500",
              }}
            >
              {info.weather}
            </Typography>

            {/* Weather Info Grid */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 2,
                mt: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.5,
                  backgroundColor: "rgba(52, 152, 219, 0.1)",
                  borderRadius: "8px",
                }}
              >
                <ThermostatIcon sx={{ color: "#3498db" }} />
                <Typography variant="body1" sx={{ fontWeight: "500" }}>
                  Feels Like:{" "}
                  <span style={{ color: "#2c3e50" }}>
                    {Math.round(info.feelLike)}°C
                  </span>
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.5,
                  backgroundColor: "rgba(52, 152, 219, 0.1)",
                  borderRadius: "8px",
                }}
              >
                <OpacityIcon sx={{ color: "#3498db" }} />
                <Typography variant="body1" sx={{ fontWeight: "500" }}>
                  Humidity:{" "}
                  <span style={{ color: "#2c3e50" }}>{info.humidity}%</span>
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.5,
                  backgroundColor: "rgba(52, 152, 219, 0.1)",
                  borderRadius: "8px",
                }}
              >
                <ThermostatIcon sx={{ color: "#3498db" }} />
                <Typography variant="body1" sx={{ fontWeight: "500" }}>
                  Min:{" "}
                  <span style={{ color: "#2c3e50" }}>
                    {Math.round(info.tempMin)}°C
                  </span>
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.5,
                  backgroundColor: "rgba(52, 152, 219, 0.1)",
                  borderRadius: "8px",
                }}
              >
                <ThermostatIcon sx={{ color: "#3498db" }} />
                <Typography variant="body1" sx={{ fontWeight: "500" }}>
                  Max:{" "}
                  <span style={{ color: "#2c3e50" }}>
                    {Math.round(info.tempMax)}°C
                  </span>
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </ThemeProvider>
  );
}
