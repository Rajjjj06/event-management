import { useState } from 'react';
import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  Link as MuiLink,
  Alert,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
  CircularProgress
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/api';
import LoginIcon from '@mui/icons-material/Login';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('user');
  const { login } = useAuth();
  const navigate = useNavigate();

  const demoAccounts = [
    { role: 'superadmin', email: 'admin@campus.com', desc: 'Super Admin - Full Control', password: 'admin123' },
    { role: 'admin', email: 'manager@campus.com', desc: 'Admin - Manage Events & Users', password: 'admin123' },
    { role: 'creator', email: 'creator@campus.com', desc: 'Creator - Create Events', password: 'admin123' },
    { role: 'user', email: 'user@campus.com', desc: 'Regular User - View Events', password: 'admin123' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.login({ email, password, role: selectedRole });
      const { token, user: userData } = response.data.data;
      login(token, userData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role, demoEmail, demoPassword) => {
    setLoading(true);
    setError('');
    try {
      const response = await authAPI.login({ email: demoEmail, password: demoPassword, role });
      const { token, user: userData } = response.data.data;
      login(token, userData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Card elevation={4} sx={{ borderRadius: 2, mb: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <LoginIcon sx={{ fontSize: 48, color: '#1976d2', mb: 1 }} />
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Login to access your saved events
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email Address"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              sx={{ mb: 2 }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              sx={{ mb: 3 }}
            />

            <Box sx={{ mb: 3 }}>
              <Typography variant="caption" display="block" sx={{ mb: 1.5, fontWeight: 600 }}>
                Select Role:
              </Typography>
              <RadioGroup
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                sx={{ gap: 0.5 }}
              >
                <FormControlLabel
                  value="superadmin"
                  control={<Radio size="small" />}
                  label="Super Admin (Full Control)"
                  sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.9rem' } }}
                />
                <FormControlLabel
                  value="admin"
                  control={<Radio size="small" />}
                  label="Admin (Manage Events & Users)"
                  sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.9rem' } }}
                />
                <FormControlLabel
                  value="creator"
                  control={<Radio size="small" />}
                  label="Creator (Create Events)"
                  sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.9rem' } }}
                />
                <FormControlLabel
                  value="user"
                  control={<Radio size="small" />}
                  label="User (View Events)"
                  sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.9rem' } }}
                />
              </RadioGroup>
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={loading}
              sx={{
                py: 1.5,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                mb: 2
              }}
            >
              {loading ? <CircularProgress size={24} /> : 'Login'}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Don&apos;t have an account?{' '}
                <MuiLink
                  component={Link}
                  to="/register"
                  sx={{
                    fontWeight: 600,
                    textDecoration: 'none',
                    '&:hover': { textDecoration: 'underline' }
                  }}
                >
                  Register here
                </MuiLink>
              </Typography>
            </Box>
          </form>
        </CardContent>
      </Card>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
          Demo Accounts
        </Typography>
        <Box sx={{ display: 'grid', gap: 1 }}>
          {demoAccounts.map((account) => (
            <Button
              key={account.role}
              fullWidth
              variant="outlined"
              disabled={loading}
              onClick={() => handleDemoLogin(account.role, account.email, account.password)}
              sx={{
                justifyContent: 'flex-start',
                textTransform: 'none',
                py: 1.5,
                color: 'text.primary',
                borderColor: '#e0e0e0',
                '&:hover': {
                  borderColor: '#1976d2',
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="body2" fontWeight={600}>
                  {account.desc}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {account.email}
                </Typography>
              </Box>
            </Button>
          ))}
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
