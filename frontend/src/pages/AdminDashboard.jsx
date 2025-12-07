import { useState, useEffect } from 'react';
import { Container, Grid, Paper, Typography, Box, Button, Card, CardContent, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { eventsAPI, usersAPI } from '../api/api';
import AdminSidebar from '../components/AdminSidebar';
import EventIcon from '@mui/icons-material/Event';
import PeopleIcon from '@mui/icons-material/People';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState([
    { label: 'Total Events', value: 0, icon: <EventIcon sx={{ fontSize: 40, color: '#1976d2' }} />, action: () => navigate('/admin/events') },
    { label: 'Total Users', value: 0, icon: <PeopleIcon sx={{ fontSize: 40, color: '#ff5722' }} />, action: user?.role === 'superadmin' ? () => navigate('/admin/roles') : null },
    { label: 'Your Events', value: 0, icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#4caf50' }} />, action: () => navigate('/admin/events') },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const eventsResponse = user?.role === 'creator' 
          ? await eventsAPI.getEvents()
          : await eventsAPI.getAllEventsForAdmin();
        
        const events = eventsResponse.data.data.events;
        let totalEvents = events.length;
        let yourEvents = 0;

        if (user?.role === 'creator') {
          yourEvents = events.filter(e => e.createdBy?.id === user?.id || e.createdBy?._id === user?.id).length;
        } else {
          yourEvents = events.filter(e => e.createdBy?.id === user?.id || e.createdBy?._id === user?.id).length;
        }

        let totalUsers = 0;
        if (user?.role === 'superadmin') {
          try {
            const usersResponse = await usersAPI.getUsers();
            totalUsers = usersResponse.data.data.users.length;
          } catch (err) {
            console.error('Failed to fetch users:', err);
          }
        }

        setStats([
          { label: 'Total Events', value: totalEvents, icon: <EventIcon sx={{ fontSize: 40, color: '#1976d2' }} />, action: () => navigate('/admin/events') },
          { label: 'Total Users', value: totalUsers, icon: <PeopleIcon sx={{ fontSize: 40, color: '#ff5722' }} />, action: user?.role === 'superadmin' ? () => navigate('/admin/roles') : null },
          { label: 'Your Events', value: yourEvents, icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#4caf50' }} />, action: () => navigate('/admin/events') },
        ]);
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchStats();
    }
  }, [user, navigate]);

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 0 }}>
      <AdminSidebar />

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <AdminPanelSettingsIcon sx={{ color: '#1976d2', fontSize: 32 }} />
            <Typography
              variant="h4"
              component="h1"
              sx={{ fontWeight: 700, color: '#1976d2' }}
            >
              Admin Dashboard
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Welcome, <strong>{user?.name}</strong> ({user?.role})
          </Typography>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    cursor: stat.action ? 'pointer' : 'default',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': stat.action ? {
                      transform: 'translateY(-4px)',
                      boxShadow: 4
                    } : {}
                  }}
                  onClick={stat.action}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography color="text.secondary" gutterBottom variant="body2">
                          {stat.label}
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                          {stat.value}
                        </Typography>
                      </Box>
                      {stat.icon}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
            Quick Actions
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {['creator', 'admin', 'superadmin'].includes(user?.role) && (
              <Button
                variant="contained"
                onClick={() => navigate('/admin/create-event')}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Create New Event
              </Button>
            )}
            {['creator', 'admin', 'superadmin'].includes(user?.role) && (
              <Button
                variant="outlined"
                onClick={() => navigate('/admin/events')}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Manage Events
              </Button>
            )}
            {user?.role === 'superadmin' && (
              <Button
                variant="outlined"
                onClick={() => navigate('/admin/roles')}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Manage Roles
              </Button>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
