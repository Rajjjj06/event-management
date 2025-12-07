import { useState } from 'react';
import { Box, Container, TextField, Button, Paper, Typography, MenuItem, Card, CardContent, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { eventsAPI } from '../api/api';
import AdminSidebar from '../components/AdminSidebar';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const AdminCreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    category: 'workshop',
    mode: 'offline',
    description: '',
    registrationLink: '',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'
  });
  const [submitMessage, setSubmitMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date || !formData.location) {
      setSubmitMessage('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setSubmitMessage('');
    try {
      await eventsAPI.createEvent(formData);
      setSubmitMessage('Event created successfully!');
      setTimeout(() => {
        navigate('/admin/events');
      }, 1500);
    } catch (err) {
      setSubmitMessage(err.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 0 }}>
      <AdminSidebar />

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/admin/events')}
            sx={{ textTransform: 'none' }}
          >
            Back
          </Button>
          <Typography
            variant="h4"
            component="h1"
            sx={{ fontWeight: 700, color: '#1976d2' }}
          >
            Create New Event
          </Typography>
        </Box>

        <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
          <form onSubmit={handleSubmit}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>
              Event Details
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
              <TextField
                label="Event Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                fullWidth
                required
              />
              <TextField
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
              <TextField
                label="Time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                fullWidth
                required
              />
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
              <TextField
                select
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                fullWidth
              >
                <MenuItem value="hackathon">Hackathon</MenuItem>
                <MenuItem value="workshop">Workshop</MenuItem>
                <MenuItem value="seminar">Seminar</MenuItem>
              </TextField>
              <TextField
                select
                label="Mode"
                name="mode"
                value={formData.mode}
                onChange={handleChange}
                fullWidth
              >
                <MenuItem value="online">Online</MenuItem>
                <MenuItem value="offline">Offline</MenuItem>
              </TextField>
            </Box>

            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={5}
              sx={{ mb: 3 }}
            />

            <TextField
              label="Registration Link"
              name="registrationLink"
              type="url"
              value={formData.registrationLink}
              onChange={handleChange}
              fullWidth
              sx={{ mb: 3 }}
            />

            <TextField
              label="Image URL"
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              fullWidth
              sx={{ mb: 3 }}
            />

            {submitMessage && (
              <Card sx={{
                mb: 3,
                backgroundColor: submitMessage.includes('success') ? '#e8f5e9' : '#fff3e0',
                border: `1px solid ${submitMessage.includes('success') ? '#4caf50' : '#ff9800'}`
              }}>
                <CardContent>
                  <Typography sx={{ color: submitMessage.includes('success') ? '#2e7d32' : '#e65100' }}>
                    {submitMessage}
                  </Typography>
                </CardContent>
              </Card>
            )}

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
                sx={{ textTransform: 'none', fontWeight: 600, px: 4 }}
              >
                {loading ? 'Creating...' : 'Create Event'}
              </Button>
              <Button
                type="button"
                variant="outlined"
                onClick={() => navigate('/admin/events')}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Cancel
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default AdminCreateEvent;
