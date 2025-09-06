import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  LinearProgress
} from '@mui/material';
import {
  AccountBalanceWallet,
  TrendingUp,
  Payment,
  History
} from '@mui/icons-material';
import AppLayout from '../Layout/AppLayout';

const Income = () => {
  return (
    <AppLayout>
      <Container maxWidth="sm" sx={{ py: 2 }}>
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Income Overview
          </Typography>
          
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <AccountBalanceWallet sx={{ color: 'primary.main', mb: 1 }} />
                  <Typography variant="body2">Total Income</Typography>
                  <Typography variant="h6" color="success.main">
                    $0.00
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <TrendingUp sx={{ color: 'primary.main', mb: 1 }} />
                  <Typography variant="body2">Today's Income</Typography>
                  <Typography variant="h6" color="success.main">
                    $0.00
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" gutterBottom>
              Weekly Target
            </Typography>
            <LinearProgress variant="determinate" value={30} sx={{ mb: 1 }} />
            <Typography variant="body2" color="text.secondary">
              $0 of $100
            </Typography>
          </Box>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Recent Transactions
          </Typography>
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <History sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
            <Typography variant="body2" color="text.secondary">
              No transactions yet
            </Typography>
          </Box>
        </Paper>
      </Container>
    </AppLayout>
  );
};

export default Income;