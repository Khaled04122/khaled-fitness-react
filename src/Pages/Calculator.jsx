import { Box, Button, Typography, TextField, MenuItem, Paper } from "@mui/material";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../Hooks/useAuth";

export default function Calculator() {

  const { saveFitnessResult } = useAuth();

  const [data, setData] = useState({
    age: "",
    weight: "",
    height: "",
    gender: "male",
    activity: "1.2",
    goal: "maintain",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setResult(null);
  };

  const calculate = () => {
    const age = Number(data.age);
    const weight = Number(data.weight);
    const height = Number(data.height);

    if (!(age >= 18 && age <= 100 &&
      weight > 0 && weight <= 500 &&
      height >= 100 && height <= 250)) {
      toast.error("Enter valid information");
      return;
    }

    const bmi = weight / (height / 100) ** 2;

    let bmr = 10 * weight + 6.25 * height - 5 * age;

    if (data.gender === "male") {
      bmr = bmr + 5;
    } else {
      bmr = bmr - 161;
    }

    const tdee = bmr * Number(data.activity);
    let calories = tdee;

    if (data.goal === "lose") {
      calories = tdee - 300;
    } else if (data.goal === "gain") {
      calories = tdee + 300;
    }

    let category;

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi < 25) {
      category = "Normal Weight";
    } else if (bmi < 30) {
      category = "Overweight";
    } else {
      category = "Obesity";
    }

    setResult({
      bmi: bmi.toFixed(2),
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      calories: Math.round(calories),
      category: category,
    });

    toast.success("Calculation completed");
  };

  return (
    <Box sx={{ bgcolor: "#121212", p: 4 }}>
      <Typography variant="h3" color="#FFC107" mb={3}>
        Fitness Calculator
      </Typography>

      <Paper sx={{ maxWidth: 500, mx: "auto", p: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

          <TextField label="Age" name="age" type="number"
            value={data.age} onChange={handleChange} />

          <TextField label="Weight (kg)" name="weight" type="number"
            value={data.weight} onChange={handleChange} />

          <TextField label="Height (cm)" name="height" type="number"
            value={data.height} onChange={handleChange} />

          <TextField select label="Gender" name="gender"
            value={data.gender} onChange={handleChange}>
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
          </TextField>

          <TextField select label="Activity" name="activity"
            value={data.activity} onChange={handleChange}>
            <MenuItem value="1.2">Sedentary</MenuItem>
            <MenuItem value="1.375">Lightly Active</MenuItem>
            <MenuItem value="1.55">Moderately Active</MenuItem>
            <MenuItem value="1.725">Very Active</MenuItem>
            <MenuItem value="1.9">Extra Active</MenuItem>
          </TextField>

          <TextField select label="Goal" name="goal"
            value={data.goal} onChange={handleChange}>
            <MenuItem value="lose">Lose Weight</MenuItem>
            <MenuItem value="maintain">Maintain Weight</MenuItem>
            <MenuItem value="gain">Gain Weight</MenuItem>
          </TextField>

          <Button variant="contained" onClick={calculate}
            sx={{ bgcolor: "#FFC107", color: "black" }}>
            Calculate
          </Button>

          {result && (
            <Box sx={{ bgcolor: "#121212", color: "white", p: 3 }}>

              <Typography>BMI: {result.bmi}</Typography>
              <Typography>Category: {result.category}</Typography>
              <Typography>BMR: {result.bmr}</Typography>
              <Typography>TDEE: {result.tdee}</Typography>
              <Typography>Target Calories: {result.calories}</Typography>

              <Typography variant="caption">
                Estimated values for adults. Calories in kcal/day.
              </Typography>

              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 3 }}
                onClick={() => saveFitnessResult(result)}
              >
                Save My Results
              </Button>

            </Box>
          )}

        </Box>
      </Paper>
    </Box>
  );
}