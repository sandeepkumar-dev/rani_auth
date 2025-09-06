import React from 'react';
import {
  Typography,
  Paper,
  Box
} from '@mui/material';
import DashboardLayout from '../Layout/DashboardLayout';

const Profile = () => {
  return (
    <DashboardLayout>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: 'primary.main' }}>
          Profile Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This is your profile page. You can update your personal information here.
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2">
            Profile features coming soon...
          </Typography>
        </Box>
      </Paper>
    </DashboardLayout>
  );
};

export default Profile;