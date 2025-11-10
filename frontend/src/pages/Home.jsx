import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, Typography, Container, Paper } from '@mui/material';

const Home = () => {
  const [donations, setDonations] = useState([]);
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');

  const fetchDonations = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/donations', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.error('Error fetching donations:', error);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5001/api/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ amount: Number(amount), purpose }),
      });
      setAmount('');
      setPurpose('');
      fetchDonations();
    } catch (error) {
      console.error('Error creating donation:', error);
    }
  };

  return (
    <Container>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Make a Donation
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="amount"
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="purpose"
            label="Purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Submit Donation
          </Button>
        </Box>

        <Typography variant="h4" gutterBottom>
          Your Donations
        </Typography>
        {donations.map((donation) => (
          <Paper key={donation._id} sx={{ p: 2, mb: 2 }}>
            <Typography variant="h6">Amount: ${donation.amount}</Typography>
            <Typography>Purpose: {donation.purpose}</Typography>
            <Typography>Status: {donation.status}</Typography>
            <Typography>Date: {new Date(donation.createdAt).toLocaleDateString()}</Typography>
          </Paper>
        ))}
      </Box>
    </Container>
  );
};

export default Home;