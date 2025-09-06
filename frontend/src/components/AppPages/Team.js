import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar
} from '@mui/material';
import {
  Group,
  PersonAdd,
  TrendingUp
} from '@mui/icons-material';
import AppLayout from '../Layout/AppLayout';

const Team = () => {
  return (
    <AppLayout>
      <Container maxWidth="sm" sx={{ py: 2 }}>
        <Paper sx={{ p: 2, mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main' }}>
              My Team
            </Typography>
            <Avatar sx={{ bgcolor: 'primary.main' }}>
              <Group />
            </Avatar>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4">0</Typography>
                  <Typography variant="body2">Total Members</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4">0</Typography>
                  <Typography variant="body2">Active Today</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Invite Friends
          </Typography>
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <PersonAdd sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Share your referral code and earn rewards
            </Typography>
            <Card sx={{ bgcolor: 'primary.light', color: 'primary.contrastText' }}>
              <CardContent>
                <Typography variant="h6">REF12345</Typography>
              </CardContent>
            </Card>
          </Box>
        </Paper>
      </Container>
    </AppLayout>
  );
};

export default Team;