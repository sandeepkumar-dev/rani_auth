import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Menu,
  MenuItem,
  IconButton,
  Button
} from '@mui/material';
import {
  AccountCircle,
  ExitToApp,
  ArrowBack
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = React.useState(null);
  
  // For demo purposes - replace with your actual auth service
  const user = { firstName: 'User' }; // Replace with: authService.getCurrentUser();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // Replace with: authService.logout();
    console.log('Logout clicked');
    navigate('/login');
    handleClose();
  };

  const handleHome = () => {
    navigate('/');
  };

  const handleBack = () => {
    navigate(-1);
  };

  const isAuthPage = ['/login', '/register', '/forgot-password', '/reset-password'].includes(location.pathname);
  const isHomePage = location.pathname === '/';

  // Don't show header on auth pages
  if (isAuthPage) {
    return null;
  }

  return (
    <AppBar position="static" sx={{ bgcolor: 'primary.main', mb: 2 }}>
      <Toolbar>
        {/* Back Button for non-home pages */}
        {!isHomePage && (
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleBack}
            sx={{ mr: 1 }}
          >
            <ArrowBack />
          </IconButton>
        )}

        {/* Logo/Home Button */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, cursor: 'pointer' }} onClick={handleHome}>
          <Typography variant="h6" component="div" sx={{ display: 'flex', alignItems: 'center' }}>
            👑 Rani Trades
          </Typography>
        </Box>

        {/* User Menu or Login Button */}
        {user ? (
          <Box>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
            >
              <AccountCircle sx={{ fontSize: 32 }} />
              <Typography variant="body1" sx={{ ml: 1, display: { xs: 'none', sm: 'block' } }}>
                {user.firstName}
              </Typography>
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={() => { navigate('/my'); handleClose(); }}>
                <AccountCircle sx={{ mr: 1 }} /> Profile
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <ExitToApp sx={{ mr: 1 }} /> Logout
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Button color="inherit" onClick={() => navigate('/login')}>
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;