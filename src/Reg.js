import React from 'react';
import { Paper, TextField, Button, Typography, Box } from '@mui/material';

const Reg = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: "url('https://mec.edu.in/wp-content/uploads/2020/08/banner-2.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: 3
      }}
    >
      <Paper
        elevation={15}
        sx={{
          width: 400,
          padding: 4,
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          backgroundColor: 'rgba(199, 237, 219, 0.92)'
        }}
      >
        <Typography variant="h4" textAlign="center">
          Registration
        </Typography>

        <TextField label="Enter Your Name" fullWidth style={{ backgroundColor: 'white' }}/>
        <TextField label="Enter Your Email" fullWidth />
        <TextField label="Enter Your Phone" fullWidth />
        <TextField label="Enter Your Address" fullWidth />
        <TextField label="Enter Your 12th Cutoff" fullWidth />
        <TextField label="Enter Your 12th Total" fullWidth />
        <TextField label="Enter Your Native" fullWidth />
        <TextField label="Enter Your State" fullWidth />
        <TextField label="Enter Your Gender" fullWidth />
        <TextField label="Enter Your Age" fullWidth />

        <Button variant="contained" fullWidth>
          Register
        </Button>
      </Paper>
    </Box>
  );
};

export default Reg;