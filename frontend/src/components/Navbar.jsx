import { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Avatar, Box,
  Menu, MenuItem, Divider, InputBase, useMediaQuery, useTheme
} from '@mui/material';
import { Search as SearchIcon, Logout, Person } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

/**
 * Navbar — top app bar with logo, search field (UI only), and user avatar menu.
 */
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleAvatarClick = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/login');
  };

  // Generate initials from name
  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <AppBar position="sticky" elevation={1} sx={{ bgcolor: 'white', color: 'text.primary' }}>
      <Toolbar sx={{ gap: 1 }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mr: 2, textDecoration: 'none' }}>
          <Box
            sx={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>S</Typography>
          </Box>
          {!isMobile && (
            <Typography variant="h6" color="primary" fontWeight={700}>
              SocialFeed
            </Typography>
          )}
        </Box>

        {/* Search bar */}
        <Box
          sx={{
            flex: 1, maxWidth: 440,
            bgcolor: '#f0f2f5', borderRadius: 24,
            display: 'flex', alignItems: 'center',
            px: 2, py: 0.5,
          }}
        >
          <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
          <InputBase
            id="navbar-search"
            placeholder="Search posts, users..."
            sx={{ flex: 1, fontSize: 14 }}
          />
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* User Avatar */}
        <IconButton id="navbar-avatar-btn" onClick={handleAvatarClick} size="small">
          <Avatar
            sx={{ bgcolor: user?.avatarColor || '#1976d2', width: 36, height: 36, fontWeight: 700 }}
          >
            {initials}
          </Avatar>
        </IconButton>

        {/* Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          PaperProps={{ elevation: 3, sx: { borderRadius: 2, minWidth: 180 } }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography fontWeight={700} variant="subtitle2">{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={handleMenuClose}>
            <Person fontSize="small" sx={{ mr: 1 }} /> Profile
          </MenuItem>
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
            <Logout fontSize="small" sx={{ mr: 1 }} /> Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
