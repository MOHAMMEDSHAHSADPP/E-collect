import React, { useState } from "react";
import { TextField, Button, Paper, Box, Typography } from "@mui/material";
import axios from "axios";

const Add = () => {
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");
  const [Department, setDepartment] = useState("");
  const [Mark, setMark] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3010/add", {  // Removed extra space
        Name,
        Age: Number(Age),
        Department,
        Mark: Number(Mark),
      })
      .then((res) => {
        alert("Student added successfully!");
        setName("");
        setAge("");
        setDepartment("");
        setMark("");
      })
      .catch((err) => {
        console.error(err);
        alert("Error adding student");
      });
  };

  return (
    <Paper
      elevation={5}
      sx={{
        maxWidth: 400,
        margin: "40px auto",
        padding: 4,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h5"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold" }}
      >
        Add Student Details
      </Typography>

      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
        onSubmit={handleSubmit}
      >
        <TextField
          label="Name"
          variant="outlined"
          fullWidth
          value={Name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="Age"
          type="number"
          variant="outlined"
          fullWidth
          inputProps={{ min: 0 }}
          value={Age}
          onChange={(e) => setAge(e.target.value)}
        />
        <TextField
          label="Department"
          variant="outlined"
          fullWidth
          value={Department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <TextField
          label="Mark"
          type="number"
          variant="outlined"
          fullWidth
          inputProps={{ min: 0 }}
          value={Mark}
          onChange={(e) => setMark(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{ marginTop: 2, borderRadius: 2 }}
          type="submit"
        >
          Add Student
        </Button>
      </Box>
    </Paper>
  );
};

export default Add;
