import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Divider,
  Chip
} from '@mui/material';
import {
  Close,
  LocalFireDepartment,
  Campaign,
  AccountBalanceWallet,
  Group
} from '@mui/icons-material';

const LoginPopup = ({ open, onClose }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
          border: '2px solid #d4af37'
        }
      }}
    >
      {/* Header */}
      <DialogTitle sx={{ 
        bgcolor: 'primary.main', 
        color: 'white', 
        textAlign: 'center',
        position: 'relative'
      }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
          WatchApp
        </Typography>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'white',
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {/* Recharge Section */}
        

        {/* GOOD NEWS Section */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <LocalFireDepartment 
              sx={{ color: 'error.main', mr: 1, fontSize: 24 }} 
              className="fire-icon"
            />
            <Typography variant="h6" sx={{ color: 'error.main', fontWeight: 'bold' }}>
              GOOD NEWS 🔥️
            </Typography>
          </Box>

          <Card sx={{ bgcolor: 'error.light', color: 'error.contrastText', mb: 2 }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Campaign sx={{ mr: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  Announcement🔥️
                </Typography>
              </Box>

              <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 1, mb: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.primary', textAlign: 'center', fontWeight: 'bold' }}>
                  🍟️ Get 50Rs on first purchase starting August 18
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center' }}>
                <Chip 
                  label="Minimum Recharge €10 RS" 
                  color="primary" 
                  variant="filled"
                  sx={{ color: 'white', fontWeight: 'bold' }}
                  className="pulse"
                />
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Join Channel Section */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="body2" gutterBottom sx={{ fontWeight: 'bold' }}>
            Join Channel
          </Typography>
          <Card sx={{ bgcolor: 'success.light', color: 'success.contrastText' }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                [GOOD NEWS]
              </Typography>
            </CardContent>
          </Card>
        </Box>

        {/* Navigation Hint */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Navigate using bottom menu:
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
            {['Home', 'Income', 'Team', 'Share', 'My'].map((item) => (
              <Chip
                key={item}
                label={item}
                size="small"
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        </Box>

        {/* Action Button */}
        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Button
            variant="contained"
            size="large"
            onClick={onClose}
            sx={{
              borderRadius: 2,
              px: 4,
              bgcolor: 'primary.main',
              '&:hover': { bgcolor: 'primary.dark' }
            }}
          >
            Get Started
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default LoginPopup;
