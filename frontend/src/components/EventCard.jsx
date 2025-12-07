import { Card, CardMedia, CardContent, Typography, Button, Chip, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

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
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        }
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={event.image}
        alt={event.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Box sx={{ mb: 1 }}>
          <Chip
            label={event.category}
            size="small"
            sx={{
              backgroundColor: getCategoryColor(event.category),
              color: 'white',
              fontWeight: 500,
              textTransform: 'capitalize'
            }}
          />
        </Box>

        <Typography
          variant="h6"
          component="h3"
          gutterBottom
          sx={{
            fontWeight: 600,
            fontSize: '1.1rem',
            lineHeight: 1.3,
            mb: 1.5
          }}
        >
          {event.title}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 0.5 }}>
          <CalendarTodayIcon sx={{ fontSize: 16, color: '#757575' }} />
          <Typography variant="body2" color="text.secondary">
            {new Date(event.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 0.5 }}>
          <LocationOnIcon sx={{ fontSize: 16, color: '#757575' }} />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {event.location}
          </Typography>
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate(`/event/${event.id}`)}
          sx={{
            textTransform: 'none',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: '#1565c0'
            }
          }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default EventCard;
