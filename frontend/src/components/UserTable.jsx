import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Box,
  Typography,
  Button
} from '@mui/material';
import { useState } from 'react';
import RoleBadge from './RoleBadge';
import DeleteIcon from '@mui/icons-material/Delete';

const UserTable = ({ users, onRoleChange, onDeleteUser, currentUserRole }) => {
  const [changes, setChanges] = useState({});

  const handleRoleSelect = (userId, newRole) => {
    setChanges(prev => ({ ...prev, [userId]: newRole }));
  };

  const handleSave = (userId) => {
    if (changes[userId]) {
      onRoleChange(userId, changes[userId]);
      setChanges(prev => {
        const updated = { ...prev };
        delete updated[userId];
        return updated;
      });
    }
  };

  const canChangeRole = (userRole) => {
    if (currentUserRole === 'superadmin') return true;
    if (currentUserRole === 'admin' && (userRole === 'creator' || userRole === 'user')) {
      return true;
    }
    return false;
  };

  const getAvailableRoles = (userRole) => {
    if (currentUserRole === 'superadmin') {
      return ['user', 'admin', 'creator'];
    }
    if (currentUserRole === 'admin') {
      if (userRole === 'admin') return [];
      return ['user', 'creator'];
    }
    return [];
  };

  if (users.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">No users found</Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Current Role</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Change Role</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map(user => {
            const availableRoles = getAvailableRoles(user.role);
            const canChange = canChangeRole(user.role) && availableRoles.length > 0;
            const selectedRole = changes[user.id] || user.role;

            return (
              <TableRow key={user.id} sx={{ '&:hover': { backgroundColor: '#fafafa' } }}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <RoleBadge role={user.role} size="small" />
                </TableCell>
                <TableCell>
                  {canChange ? (
                    <Select
                      value={selectedRole}
                      onChange={(e) => handleRoleSelect(user.id, e.target.value)}
                      size="small"
                      sx={{ minWidth: 120 }}
                    >
                      {availableRoles.map(role => (
                        <MenuItem key={role} value={role}>
                          {role.charAt(0).toUpperCase() + role.slice(1)}
                        </MenuItem>
                      ))}
                    </Select>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      —
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {canChange && changes[user.id] && (
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleSave(user.id)}
                        sx={{ textTransform: 'none' }}
                      >
                        Save
                      </Button>
                    )}
                    {currentUserRole === 'superadmin' && (
                      <Button
                        size="small"
                        startIcon={<DeleteIcon />}
                        color="error"
                        onClick={() => onDeleteUser(user.id)}
                        sx={{ textTransform: 'none' }}
                      >
                        Delete
                      </Button>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UserTable;
