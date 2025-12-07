import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Typography } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardIcon from '@mui/icons-material/Dashboard';
import EventIcon from '@mui/icons-material/Event';
import AddIcon from '@mui/icons-material/Add';
import PeopleIcon from '@mui/icons-material/People';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: <DashboardIcon />, roles: ['admin', 'superadmin', 'creator'] },
    { label: 'Events', path: '/admin/events', icon: <EventIcon />, roles: ['admin', 'superadmin', 'creator'] },
    { label: 'Create Event', path: '/admin/create-event', icon: <AddIcon />, roles: ['admin', 'superadmin', 'creator'] },
    { label: 'Manage Roles', path: '/admin/roles', icon: <PeopleIcon />, roles: ['superadmin'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <Box
      sx={{
        width: { xs: '100%', md: 250 },
        backgroundColor: '#fafafa',
        borderRight: { xs: 'none', md: '1px solid #e0e0e0' },
        borderBottom: { xs: '1px solid #e0e0e0', md: 'none' },
        p: 2
      }}
    >
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <AdminPanelSettingsIcon sx={{ color: '#1976d2' }} />
          <Typography variant="subtitle1" fontWeight={600}>
            Admin Panel
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary">
          Manage events and users
        </Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      <List disablePadding>
        {filteredItems.map(item => (
          <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 1,
                backgroundColor: isActive(item.path) ? '#e3f2fd' : 'transparent',
                color: isActive(item.path) ? '#1976d2' : 'text.primary',
                '&:hover': {
                  backgroundColor: '#f0f0f0'
                },
                pl: 2
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive(item.path) ? '#1976d2' : 'inherit',
                  minWidth: 40
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: '0.95rem',
                  fontWeight: isActive(item.path) ? 600 : 400
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default AdminSidebar;
