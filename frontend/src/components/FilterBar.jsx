import { Box, TextField, MenuItem, Paper } from '@mui/material';

const FilterBar = ({ filters, onFilterChange }) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 2
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 2
        }}
      >
        <TextField
          label="Search Events"
          variant="outlined"
          size="small"
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          placeholder="Search by title..."
          fullWidth
        />

        <TextField
          select
          label="Category"
          variant="outlined"
          size="small"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
          fullWidth
        >
          <MenuItem value="all">All Categories</MenuItem>
          <MenuItem value="hackathon">Hackathon</MenuItem>
          <MenuItem value="workshop">Workshop</MenuItem>
          <MenuItem value="seminar">Seminar</MenuItem>
        </TextField>

        <TextField
          select
          label="Mode"
          variant="outlined"
          size="small"
          value={filters.mode}
          onChange={(e) => onFilterChange('mode', e.target.value)}
          fullWidth
        >
          <MenuItem value="all">All Modes</MenuItem>
          <MenuItem value="online">Online</MenuItem>
          <MenuItem value="offline">Offline</MenuItem>
        </TextField>

        <TextField
          label="Date"
          variant="outlined"
          size="small"
          type="date"
          value={filters.date}
          onChange={(e) => onFilterChange('date', e.target.value)}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />
      </Box>
    </Paper>
  );
};

export default FilterBar;
