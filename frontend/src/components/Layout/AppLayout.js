import React from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import AppBottomNavigation from './BottomNavigation';

const AppLayout = ({ children }) => {
  return (
    <Box sx={{ 
      minHeight: '100vh', 
      bgcolor: '#f5f5f5',
      pb: 7 // Space for bottom navigation
    }}>
      <Header />
      {children}
      <AppBottomNavigation />
    </Box>
  );
};

export default AppLayout;