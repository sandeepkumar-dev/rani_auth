import React from 'react';
import { Paper, BottomNavigation, BottomNavigationAction } from '@mui/material';
import {
  Home,
  AccountBalanceWallet,
  Group,
  Share,
  Person
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const AppBottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    { label: 'Home', icon: <Home />, path: '/' },
    { label: 'Income', icon: <AccountBalanceWallet />, path: '/income' },
    { label: 'Team', icon: <Group />, path: '/team' },
    { label: 'Share', icon: <Share />, path: '/share' },
    { label: 'My', icon: <Person />, path: '/my' },
  ];

  const currentPath = navigationItems.findIndex(item => 
    location.pathname === item.path
  );

  return (
    <Paper 
      sx={{ 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1000,
        borderTop: '1px solid #e0e0e0'
      }} 
      elevation={3}
    >
      <BottomNavigation
        showLabels
        value={currentPath}
        onChange={(event, newValue) => {
          navigate(navigationItems[newValue].path);
        }}
        sx={{
          bgcolor: 'background.paper',
          '& .MuiBottomNavigationAction-root': {
            minWidth: '60px',
            padding: '6px 0'
          }
        }}
      >
        {navigationItems.map((item, index) => (
          <BottomNavigationAction
            key={index}
            label={item.label}
            icon={item.icon}
            sx={{
              color: currentPath === index ? 'primary.main' : 'text.secondary',
              '& .MuiBottomNavigationAction-label': {
                fontSize: '0.75rem',
                mt: 0.5
              }
            }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default AppBottomNavigation;