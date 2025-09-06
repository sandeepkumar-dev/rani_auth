import React from 'react';
import {
  Typography,
  Paper,
  Box
} from '@mui/material';
import DashboardLayout from '../Layout/DashboardLayout';

const Settings = () => {
  return (
    <DashboardLayout>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: 'primary.main' }}>
          Account Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your account settings and preferences.
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2">
            Settings features coming soon...
          </Typography>
        </Box>
      </Paper>
    </DashboardLayout>
  );
};

export default Settings;