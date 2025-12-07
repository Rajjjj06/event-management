import { useState, useEffect } from 'react';
import { Box, Container, Typography, Paper, Alert, TextField, Button, Card, CardContent, CircularProgress } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../api/api';
import AdminSidebar from '../components/AdminSidebar';
import UserTable from '../components/UserTable';
import AddIcon from '@mui/icons-material/Add';

const AdminRoles = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newUserEmail, setNewUserEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [addingUser, setAddingUser] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await usersAPI.getUsers();
        const usersData = response.data.data.users.map(u => ({
          ...u,
          id: u._id || u.id,
        }));
        setUsers(usersData);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Failed to load users');
        setMessageType('error');
        setTimeout(() => setMessage(''), 5000);
      } finally {
        setLoading(false);
      }
    };

    if (user?.role === 'superadmin') {
      fetchUsers();
    }
  }, [user]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await usersAPI.updateUserRole(userId, newRole);
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
      setMessage(`Role updated successfully`);
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update role');
      setMessageType('error');
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await usersAPI.deleteUser(userId);
      setUsers(users.filter(u => u.id !== userId));
      setMessage('User deleted successfully');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete user');
      setMessageType('error');
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const handleAddUser = async () => {
    if (!newUserEmail) {
      setMessage('Please enter an email');
      setMessageType('error');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setAddingUser(true);
    try {
      const response = await usersAPI.createUser({ email: newUserEmail });
      const newUser = {
        ...response.data.data.user,
        id: response.data.data.user.id || response.data.data.user._id,
      };
      setUsers([...users, newUser]);
      setNewUserEmail('');
      setMessage('User added successfully');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add user');
      setMessageType('error');
      setTimeout(() => setMessage(''), 5000);
    } finally {
      setAddingUser(false);
    }
  };

  if (user?.role !== 'superadmin') {
    return (
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 0 }}>
        <AdminSidebar />
        <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
          <Alert severity="error">
            Only Super Admins can access the role management page.
          </Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 0 }}>
      <AdminSidebar />

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{ fontWeight: 700, color: '#1976d2', mb: 1 }}
        >
          Manage User Roles
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Only Super Admins can manage user roles
        </Typography>

        {message && (
          <Alert severity={messageType} sx={{ mb: 3 }}>
            {message}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>

        <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 4 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Add New User
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Email Address"
              type="email"
              value={newUserEmail}
              onChange={(e) => setNewUserEmail(e.target.value)}
              placeholder="user@example.com"
              sx={{ flex: 1 }}
            />
            <Button
              variant="contained"
              disabled={addingUser}
              startIcon={addingUser ? <CircularProgress size={20} /> : <AddIcon />}
              onClick={handleAddUser}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              {addingUser ? 'Adding...' : 'Add User'}
            </Button>
          </Box>
        </Paper>

        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              <strong>Role Hierarchy:</strong>
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2 }}>
              <Box sx={{ p: 2, backgroundColor: '#d32f2f', color: 'white', borderRadius: 1, textAlign: 'center' }}>
                <Typography variant="body2" fontWeight={600}>Super Admin</Typography>
                <Typography variant="caption">Full Control</Typography>
              </Box>
              <Box sx={{ p: 2, backgroundColor: '#f57c00', color: 'white', borderRadius: 1, textAlign: 'center' }}>
                <Typography variant="body2" fontWeight={600}>Admin</Typography>
                <Typography variant="caption">Manage Events & Creators</Typography>
              </Box>
              <Box sx={{ p: 2, backgroundColor: '#388e3c', color: 'white', borderRadius: 1, textAlign: 'center' }}>
                <Typography variant="body2" fontWeight={600}>Creator</Typography>
                <Typography variant="caption">Create Events</Typography>
              </Box>
              <Box sx={{ p: 2, backgroundColor: '#1976d2', color: 'white', borderRadius: 1, textAlign: 'center' }}>
                <Typography variant="body2" fontWeight={600}>User</Typography>
                <Typography variant="caption">View Events</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          All Users ({users.length})
        </Typography>

        <UserTable
          users={users}
          onRoleChange={handleRoleChange}
          onDeleteUser={handleDeleteUser}
          currentUserRole={user?.role}
        />
          </>
        )}
      </Container>
    </Box>
  );
};

export default AdminRoles;
