import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  InputAdornment,
  Avatar,
  Divider
} from '@mui/material';
import {
  Search,
  AccountBalance,
  People,
  Share,
  Person,
  Rocket,
  Payment,
  Support,
  Satellite
} from '@mui/icons-material';
import AppLayout from '../Layout/AppLayout';
import LoginPopup from '../CommonPopup/LoginPopup';
import useLoginPopup from '../../hooks/useLoginPopup';

const Home = () => {
  const { showPopup, handleClosePopup } = useLoginPopup();

  const investmentPackages = [
    {
      id: 1,
      title: "Open 0/10",
      description: "Daily income, Daily withdrawal",
      value: "15 days",
      price: "$499",
      dailyProfit: "$130",
      totalProfit: "$1950",
      days: null,
      buttonText: "Invest now",
      color: "warning",
      icon: <Rocket />
    },
    {
      id: 2,
      title: "Open 0/10",
      description: "Daily income, Daily withdrawal",
      value: "21 days",
      price: "$799",
      dailyProfit: "$220",
      totalProfit: "$4620",
      days: null,
      buttonText: "Invest now",
      color: "warning",
      icon: <Rocket />
    },
    {
      id: 3,
      title: "Open 0/10",
      description: "Daily income, Daily withdrawal",
      value: "30 days",
      price: "$1199",
      dailyProfit: "$350",
      totalProfit: "$10500",
      days: null,
      buttonText: "Invest now",
      color: "warning",
      icon: <Rocket />
    },
    {
      id: 4,
      title: "Open 0/10",
      description: "Daily income, Daily withdrawal",
      value: "30 days",
      price: "$1599",
      dailyProfit: "$420",
      totalProfit: "$12600",
      days: null,
      buttonText: "Invest now",
      color: "warning",
      icon: <Rocket />
    },
    {
      id: 5,
      title: "open 0/10",
      description: "Daily income, Daily withdrawal",
      value: "45 days",
      price: "$2199",
      dailyProfit: "$650",
      totalProfit: "$29250",
      days: null,
      buttonText: "Invest now",
      color: "warning",
      icon: <Rocket />
    },
    {
      id: 6,
      title: "open 0/10",
      description: "Daily income, Daily withdrawal",
      value: "45 days",
      price: "$2999",
      dailyProfit: "$810",
      totalProfit: "$36450",
      days: null,
      buttonText: "Invest now",
      color: "warning",
      icon: <Rocket />
    }
  ];

  const openWindows = [
    { name: "Recharge", icon: <Payment sx={{ fontSize: 42 }}/>, color: "error" },
    { name: "Withdraw", icon: <AccountBalance sx={{ fontSize: 42 }}/>, color: "success" },
    { name: "Service", icon: <Support sx={{ fontSize: 42 }}/>, color: "info" },
    { name: "Channel", icon: <Satellite sx={{ fontSize: 42 }}/>, color: "warning" }
  ];

  return (
    <>
      <AppLayout>
        <Container maxWidth="sm" sx={{ py: 2, pb: 8 }}>
          {/* Header */}
          <Paper sx={{ p: 2, mb: 2, bgcolor: 'primary.main', color: 'white' }}>
            <Typography variant="h6" gutterBottom>
              Rani Trades
            </Typography>
            <Typography variant="body2">
              Welcome to Your Rani Trade
            </Typography>
          </Paper>

          {/* Search Bar */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
            <TextField
              fullWidth
              placeholder="Type here to search"
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Paper>

          {/* Open Windows */}
          <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Open Windows
            </Typography>
            <Grid container spacing={7}>
              {openWindows.map((item, index) => (
                <Grid item xs={6} key={index}>
                  <Card
                    sx={{
                      textAlign: 'center',
                      bgcolor: `${item.color}.main`,
                      color: 'white',
                      cursor: 'pointer',
                      '&:hover': { opacity: 0.9 },
                      mx: 0.5
                    }}
                  >
                    <CardContent sx={{ p: 1 }}>
                      <Box sx={{ mb: 0.5 }}>
                        {item.icon}
                      </Box>
                      <Typography variant="body2">
                        {item.name}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Quota Section */}
          <Paper sx={{ p: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ color: 'primary.main' }}>
                Note:
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Invest once to get earnings every day
            </Typography>
          </Paper>

          {/* Investment Packages Compact Vertical Scroll */}
          <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Investment Packages
            </Typography>
            <Box sx={{ display: 'flex', overflow: 'auto', gap: 2, pb: 1 }}>
              {investmentPackages.map((pkg) => (
                <Card
                  key={pkg.id}
                  sx={{
                    minWidth: 280,
                    border: '2px solid',
                    borderColor: `${pkg.color}.main`,
                    '&:hover': {
                      boxShadow: 3
                    }
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: `${pkg.color}.main` }}>
                        {pkg.title}
                      </Typography>
                      <Avatar
                        sx={{
                          bgcolor: `${pkg.color}.main`,
                          width: 32,
                          height: 32
                        }}
                      >
                        {pkg.icon}
                      </Avatar>
                    </Box>

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {pkg.description}
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    <Grid container spacing={1} sx={{ mb: 2 }}>
                      <Grid item xs={6}>
                        <Typography variant="h6" sx={{ color: `${pkg.color}.main`, fontWeight: 'bold' }}>
                          {pkg.value}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Value
                        </Typography>
                      </Grid>

                      {pkg.price && (
                        <Grid item xs={6}>
                          <Typography variant="h6" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                            {pkg.price}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Price
                          </Typography>
                        </Grid>
                      )}

                      {pkg.dailyProfit && (
                        <Grid item xs={6}>
                          <Typography variant="h6" sx={{ color: 'warning.main', fontWeight: 'bold' }}>
                            {pkg.dailyProfit}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Daily profit
                          </Typography>
                        </Grid>
                      )}

                      {pkg.totalProfit && (
                        <Grid item xs={6}>
                          <Typography variant="h6" sx={{ color: 'info.main', fontWeight: 'bold' }}>
                            {pkg.totalProfit}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Total profit
                          </Typography>
                        </Grid>
                      )}
                    </Grid>

                    <Button
                      fullWidth
                      variant="contained"
                      color={pkg.color}
                      size="small"
                    >
                      {pkg.buttonText}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Paper>

          <Divider sx={{ my: 2 }} />

          {/* Quick Stats */}
          <Grid container spacing={5}>
            <Grid item xs={6}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <AccountBalance sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="body2">Income</Typography>
                <Typography variant="h6" sx={{ color: 'success.main' }}>
                  $0.00
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={6}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <People sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="body2">Team</Typography>
                <Typography variant="h6">0</Typography>
              </Card>
            </Grid>
          </Grid>

          {/* Action Buttons */}
          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              fullWidth
              size="large"
              sx={{ mb: 1 }}
              startIcon={<Share />}
            >
              Share & Earn
            </Button>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              startIcon={<Person />}
            >
              My Profile
            </Button>
          </Box>
        </Container>
      </AppLayout>

      {/* Login Popup */}
      <LoginPopup open={showPopup} onClose={handleClosePopup} />
    </>
  );
};

export default Home;
