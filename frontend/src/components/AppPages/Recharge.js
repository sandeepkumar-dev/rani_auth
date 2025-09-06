import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  TextField
} from '@mui/material';

const Recharge = () => {
  const [selectedAmount, setSelectedAmount] = useState(4700);
  const [customAmount, setCustomAmount] = useState('4700');
  const [selectedChannel, setSelectedChannel] = useState('Pay - D');

  const amountOptions = [610, 1200, 2100, 3500, 4700, 5900, 9500, 13000, 17000, 25000, 35000, 42000];
  
  const channelOptions = [
    { id: 'D', name: 'Pay - D', desc: 'Fast and secure payments' },
    { id: 'T', name: 'Pay - T', desc: 'Bank transfer method' },
    { id: 'H', name: 'Pay - H', desc: 'Wallet payment' },
    { id: 'L', name: 'Pay - L', desc: 'UPI payment' }
  ];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount(amount.toString());
  };

  const handleCustomAmountChange = (e) => {
    const value = e.target.value;
    // Remove any non-numeric characters
    const numericValue = value.replace(/[^0-9]/g, '');
    setCustomAmount(numericValue);
    
    if (numericValue && !isNaN(numericValue)) {
      setSelectedAmount(parseInt(numericValue));
    } else {
      setSelectedAmount(0);
    }
  };

  const handleRecharge = () => {
    if (!selectedAmount || selectedAmount < 1) {
      alert('Please enter a valid amount');
      return;
    }
    
    alert(`Successfully recharged $${selectedAmount.toLocaleString()} via ${selectedChannel}`);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 10 }}>
      {/* Header */}
      <Paper sx={{ p: 2, mb: 2, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h6" gutterBottom>
          Balance Recharge
        </Typography>
        <Typography variant="body2">
          Please enter the recharge amount
        </Typography>
      </Paper>

      {/* Amount Selection */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
          Select Amount
        </Typography>
        
        <Grid container spacing={1} sx={{ mb: 2 }}>
          {amountOptions.map((amount) => (
            <Grid item xs={4} key={amount}>
              <Card
                sx={{
                  textAlign: 'center',
                  cursor: 'pointer',
                  bgcolor: selectedAmount === amount ? 'primary.main' : 'grey.100',
                  color: selectedAmount === amount ? 'white' : 'text.primary',
                  '&:hover': {
                    bgcolor: selectedAmount === amount ? 'primary.dark' : 'grey.200'
                  }
                }}
                onClick={() => handleAmountSelect(amount)}
              >
                <CardContent sx={{ p: 1, '&:last-child': { pb: 1 } }}>
                  <Typography variant="body2" fontWeight="bold">
                    ${amount.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          bgcolor: 'grey.100', 
          p: 1, 
          borderRadius: 1 
        }}>
          <Typography sx={{ mr: 1, fontWeight: 'bold', color: 'primary.main' }}>
            $
          </Typography>
          <TextField
            fullWidth
            value={customAmount}
            onChange={handleCustomAmountChange}
            placeholder="Or enter custom amount"
            variant="standard"
            InputProps={{ 
              disableUnderline: true,
              inputProps: { 
                style: { fontWeight: 'bold' },
                min: 1
              }
            }}
          />
        </Box>
      </Paper>

      {/* Channel Selection */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
          Please select the recharge channel
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {channelOptions.map((channel) => (
            <Card
              key={channel.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                p: 2,
                cursor: 'pointer',
                bgcolor: selectedChannel === channel.name ? 'primary.main' : 'grey.100',
                color: selectedChannel === channel.name ? 'white' : 'text.primary',
                '&:hover': {
                  bgcolor: selectedChannel === channel.name ? 'primary.dark' : 'grey.200'
                }
              }}
              onClick={() => setSelectedChannel(channel.name)}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                  fontWeight: 'bold',
                  color: 'primary.main',
                  fontSize: '1.2rem'
                }}
              >
                {channel.id}
              </Box>
              <Box>
                <Typography variant="body1" fontWeight="bold">
                  {channel.name}
                </Typography>
                <Typography variant="caption" display="block">
                  {channel.desc}
                </Typography>
              </Box>
            </Card>
          ))}
        </Box>
      </Paper>

      {/* Payment Summary */}
      <Paper sx={{ 
        p: 2, 
        mb: 2, 
        textAlign: 'center', 
        bgcolor: 'grey.50',
        border: '2px dashed',
        borderColor: 'primary.main'
      }}>
        <Typography variant="body1" gutterBottom>
          You are paying
        </Typography>
        <Typography variant="h4" color="primary.main" fontWeight="bold">
          ${selectedAmount.toLocaleString()}
        </Typography>
      </Paper>

      {/* Recharge Button */}
      <Button
        fullWidth
        variant="contained"
        size="large"
        onClick={handleRecharge}
        sx={{ 
          py: 1.5, 
          fontSize: '1.1rem', 
          fontWeight: 'bold',
          mb: 2
        }}
      >
        Recharge Now
      </Button>
    </Container>
  );
};

export default Recharge;