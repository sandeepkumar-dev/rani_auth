import React from 'react';
import { Box, Container } from '@mui/material';
import Header from './Header'; // Add Header import

const DashboardLayout = ({ children }) => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header /> {/* Add Header here */}
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {children}
      </Container>
    </Box>
  );
};

export default DashboardLayout;