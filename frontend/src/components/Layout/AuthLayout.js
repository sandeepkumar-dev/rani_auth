import React from 'react';
import { Container, Box, Paper, Typography } from '@mui/material';
import CrownIcon from '@mui/icons-material/EmojiEvents';
import Header from './Header'; // Add Header import

const AuthLayout = ({ children, title }) => {
  return (
    <>
      <Header /> {/* Add Header here */}
      <Container component="main" maxWidth="sm">
        <Box
          sx={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            py: 4,
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <CrownIcon sx={{ fontSize: 60, color: 'primary.main', mb: 1 }} />
            <Typography variant="h4" component="h1" gutterBottom>
              👑 Rani
            </Typography>
            <Typography variant="h5" component="h2" color="text.secondary">
              {title}
            </Typography>
          </Box>

          <Paper
            elevation={3}
            sx={{
              padding: 4,
              width: '100%',
              borderRadius: 3,
              background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
            }}
          >
            {children}
          </Paper>
        </Box>
      </Container>
    </>
  );
};

export default AuthLayout;