import { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box, Button, CircularProgress, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { savedEventsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';

const SavedEvents = () => {
  const [savedEvents, setSavedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSavedEvents = async () => {
      if (!user) {
        navigate('/login');
        return;
      }

      setLoading(true);
      setError('');
      try {
        const response = await savedEventsAPI.getSavedEvents();
        const eventsData = response.data.data.events.map(event => ({
          ...event,
          id: event._id,
          date: new Date(event.date).toISOString().split('T')[0],
        }));
        setSavedEvents(eventsData);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load saved events');
      } finally {
        setLoading(false);
      }
    };

    fetchSavedEvents();
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 700, color: '#1976d2' }}
        >
          Saved Events
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Your bookmarked events for quick access
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : savedEvents.length > 0 ? (
        <Grid container spacing={3}>
          {savedEvents.map(event => (
            <Grid item xs={12} sm={6} md={4} key={event.id}>
              <EventCard event={event} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
            px: 2
          }}
        >
          <BookmarkBorderIcon sx={{ fontSize: 80, color: '#bdbdbd', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            No saved events yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Start exploring and save events you&apos;re interested in
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Browse Events
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default SavedEvents;
