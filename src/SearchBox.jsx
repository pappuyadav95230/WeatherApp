import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  let getWetherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let jsonResponse = await response.json();
      console.log(jsonResponse);

      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (err) {
      throw err;
    }
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    try {
      event.preventDefault();
      console.log(city);
      setCity("");
      let newInfo = await getWetherInfo();
      updateInfo(newInfo);
      setError(false);
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="Enter City Name"
          variant="outlined"
          required
          fullWidth
          value={city}
          onChange={handleChange}
          error={error}
          helperText={error ? "City not found! Please try again." : ""}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              borderRadius: "12px",
              height: "56px",
            },
            "& .MuiInputLabel-root": {
              color: "#555",
              top: "4px",
            },
            "& .MuiInputBase-input": {
              py: "12px",
              px: "18px",
              fontSize: "1rem",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#3498db",
              borderWidth: "2px",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#2980b9",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#3498db",
              borderWidth: "2px",
            },
          }}
        />
        <br></br> <br></br>
        <Button
          variant="contained"
          type="submit"
          sx={{
            backgroundColor: "#3498db",
            padding: "12px 30px",
            fontSize: "1.1rem",
            fontWeight: "600",
            borderRadius: "12px",
            textTransform: "none",
            boxShadow: "0 4px 12px rgba(52, 152, 219, 0.4)",
            "&:hover": {
              backgroundColor: "#2980b9",
              boxShadow: "0 6px 16px rgba(52, 152, 219, 0.5)",
            },
            "&:active": {
              transform: "translateY(1px)",
            },
            minWidth: "150px",
          }}
        >
          Search
        </Button>
        {error && (
          <p style={{ color: "red", marginTop: "10px", fontSize: "0.95rem" }}>
            No such place exist!
          </p>
        )}
      </form>
    </div>
  );
}
