import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import {
  Share as ShareIcon,
  ContentCopy,
  WhatsApp,
  Telegram,
  Facebook
} from '@mui/icons-material';
import AppLayout from '../Layout/AppLayout';

const Share = () => {
  const referralLink = "https://jianchi001.com/h5/#/invite/REF12345";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Link copied to clipboard!');
  };

  return (
    <AppLayout>
      <Container maxWidth="sm" sx={{ py: 2 }}>
        <Paper sx={{ p: 2, mb: 2 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <ShareIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Share & Earn
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Invite friends and earn rewards for each successful referral
            </Typography>
          </Box>

          <Card sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', mb: 2 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="body2" gutterBottom>
                Your Referral Code
              </Typography>
              <Typography variant="h5" gutterBottom>
                REF12345
              </Typography>
              <Typography variant="body2">
                Share this code with your friends
              </Typography>
            </CardContent>
          </Card>

          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" gutterBottom>
              Your Referral Link:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Box sx={{ flex: 1, p: 1, bgcolor: 'grey.100', borderRadius: 1 }}>
                <Typography variant="body2" noWrap>
                  {referralLink}
                </Typography>
              </Box>
              <Button
                variant="outlined"
                onClick={handleCopyLink}
                startIcon={<ContentCopy />}
              >
                Copy
              </Button>
            </Box>
          </Box>

          <Typography variant="body2" gutterBottom sx={{ textAlign: 'center' }}>
            Share via:
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={4}>
              <Button
                fullWidth
                variant="contained"
                sx={{ bgcolor: '#25D366', '&:hover': { bgcolor: '#128C7E' } }}
                startIcon={<WhatsApp />}
              >
                WhatsApp
              </Button>
            </Grid>
            <Grid item xs={4}>
              <Button
                fullWidth
                variant="contained"
                sx={{ bgcolor: '#0088cc', '&:hover': { bgcolor: '#006699' } }}
                startIcon={<Telegram />}
              >
                Telegram
              </Button>
            </Grid>
            <Grid item xs={4}>
              <Button
                fullWidth
                variant="contained"
                sx={{ bgcolor: '#3b5998', '&:hover': { bgcolor: '#2d4373' } }}
                startIcon={<Facebook />}
              >
                Facebook
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </AppLayout>
  );
};

export default Share;