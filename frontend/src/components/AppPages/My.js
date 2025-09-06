import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Switch,
  Avatar
} from '@mui/material';
import {
  Person,
  Security,
  Notifications,
  Language,
  Help,
  ExitToApp,
  AccountBalance,
  History
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import AppLayout from '../Layout/AppLayout';

const My = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser()?.user;

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const menuItems = [
    {
      icon: <Person />,
      text: 'User Dashboard',
      onClick: () => navigate('/user-dashboard')
    },
    {
      icon: <AccountBalance />,
      text: 'Wallet',
      onClick: () => console.log('Wallet clicked')
    },
    {
      icon: <History />,
      text: 'Transaction History',
      onClick: () => console.log('History clicked')
    },
    {
      icon: <Security />,
      text: 'Security',
      onClick: () => console.log('Security clicked')
    },
    {
      icon: <Notifications />,
      text: 'Notifications',
      onClick: () => console.log('Notifications clicked'),
      right: <Switch defaultChecked />
    },
    {
      icon: <Language />,
      text: 'Language',
      onClick: () => console.log('Language clicked'),
      right: <Typography variant="body2">English</Typography>
    },
    {
      icon: <Help />,
      text: 'Help & Support',
      onClick: () => console.log('Help clicked')
    },
    {
      icon: <ExitToApp />,
      text: 'Logout',
      onClick: handleLogout
    }
  ];

  return (
    <AppLayout>
      <Container maxWidth="sm" sx={{ py: 2 }}>
        {/* Profile Header */}
        <Paper sx={{ p: 2, mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: 'primary.main',
                mr: 2,
                fontSize: '1.5rem'
              }}
            >
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>
            <Box>
              <Typography variant="h6">
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.phone}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Menu List */}
        <Paper>
          <List>
            {menuItems.map((item, index) => (
              <Box key={index}>
                <ListItem button onClick={item.onClick}>
                  <ListItemIcon sx={{ color: 'primary.main' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.text} />
                  {item.right}
                </ListItem>
                {index < menuItems.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
        </Paper>
      </Container>
    </AppLayout>
  );
};

export default My;