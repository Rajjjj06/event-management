import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Chip,
  Grid,
  CircularProgress,
  Alert
} from '@mui/material';
import { useState, useEffect } from 'react';
import { eventsAPI, savedEventsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LinkIcon from '@mui/icons-material/Link';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await eventsAPI.getEvent(id);
        const eventData = response.data.data.event;
        setEvent({
          ...eventData,
          id: eventData._id,
          date: new Date(eventData.date).toISOString().split('T')[0],
        });

        // Check if event is saved
        if (user) {
          try {
            const savedResponse = await savedEventsAPI.getSavedEvents();
            const savedEventIds = savedResponse.data.data.events.map(e => e._id);
            setIsSaved(savedEventIds.includes(eventData._id));
          } catch (err) {
            // If error, assume not saved
            setIsSaved(false);
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Event not found');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, user]);

  const handleSaveEvent = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setSaving(true);
    try {
      if (isSaved) {
        await savedEventsAPI.unsaveEvent(id);
        setIsSaved(false);
      } else {
        await savedEventsAPI.saveEvent(id);
        setIsSaved(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update saved event');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error || !event) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Typography variant="h5">Event not found</Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{ mt: 2 }}
        >
          Back to Home
        </Button>
      </Container>
    );
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'hackathon':
        return '#ff5722';
      case 'workshop':
        return '#4caf50';
      case 'seminar':
        return '#2196f3';
      default:
        return '#757575';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        sx={{ mb: 3 }}
      >
        Back to Home
      </Button>

      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        <Box
          component="img"
          src={event.image}
          alt={event.title}
          sx={{
            width: '100%',
            height: { xs: 250, md: 400 },
            objectFit: 'cover'
          }}
        />

        <Box sx={{ p: { xs: 3, md: 4 } }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
            <Chip
              label={event.category}
              sx={{
                backgroundColor: getCategoryColor(event.category),
                color: 'white',
                fontWeight: 500,
                textTransform: 'capitalize'
              }}
            />
            <Chip
              label={event.mode}
              variant="outlined"
              sx={{ textTransform: 'capitalize' }}
            />
          </Box>

          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 700, mb: 3 }}
          >
            {event.title}
          </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarTodayIcon sx={{ color: '#1976d2' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Date
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccessTimeIcon sx={{ color: '#1976d2' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Time
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {event.time}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOnIcon sx={{ color: '#1976d2' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Location
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {event.location}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              About This Event
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {event.description}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<LinkIcon />}
              href={event.registrationLink}
              target="_blank"
              sx={{
                flex: { xs: '1 1 100%', sm: '0 0 auto' },
                textTransform: 'none',
                fontWeight: 600,
                px: 4
              }}
            >
              Register Now
            </Button>

            <Button
              variant="outlined"
              size="large"
              disabled={saving}
              startIcon={isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
              onClick={handleSaveEvent}
              sx={{
                flex: { xs: '1 1 100%', sm: '0 0 auto' },
                textTransform: 'none',
                fontWeight: 600,
                px: 4
              }}
            >
              {saving ? 'Saving...' : isSaved ? 'Saved' : 'Save Event'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default EventDetails;
