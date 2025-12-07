import { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box, CircularProgress, Alert } from '@mui/material';
import EventCard from '../components/EventCard';
import FilterBar from '../components/FilterBar';
import { eventsAPI } from '../api/api';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    mode: 'all',
    date: ''
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.category !== 'all') params.category = filters.category;
        if (filters.mode !== 'all') params.mode = filters.mode;
        if (filters.date) params.date = filters.date;

        const response = await eventsAPI.getEvents(params);
        const eventsData = response.data.data.events.map(event => ({
          ...event,
          id: event._id,
          date: new Date(event.date).toISOString().split('T')[0],
        }));
        setEvents(eventsData);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [filters]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 700, color: '#1976d2' }}
        >
          Discover Campus Events
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Find hackathons, workshops, and seminars happening at your campus
        </Typography>
      </Box>

      <FilterBar filters={filters} onFilterChange={handleFilterChange} />

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : events.length > 0 ? (
        <Grid container spacing={3}>
          {events.map(event => (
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
          <Typography variant="h6" color="text.secondary">
            No events found matching your filters
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Home;
