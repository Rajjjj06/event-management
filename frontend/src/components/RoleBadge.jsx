import { Chip } from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import StarIcon from '@mui/icons-material/Star';
import Gavel from '@mui/icons-material/Gavel';

const RoleBadge = ({ role, size = 'medium' }) => {
  const getRoleConfig = (role) => {
    switch (role) {
      case 'superadmin':
        return {
          label: 'Super Admin',
          color: '#d32f2f',
          icon: <Gavel fontSize="small" />
        };
      case 'admin':
        return {
          label: 'Admin',
          color: '#f57c00',
          icon: <AdminPanelSettingsIcon fontSize="small" />
        };
      case 'creator':
        return {
          label: 'Creator',
          color: '#388e3c',
          icon: <StarIcon fontSize="small" />
        };
      default:
        return {
          label: 'User',
          color: '#1976d2'
        };
    }
  };

  const config = getRoleConfig(role);

  return (
    <Chip
      icon={config.icon}
      label={config.label}
      size={size}
      sx={{
        backgroundColor: config.color,
        color: 'white',
        fontWeight: 600,
        textTransform: 'capitalize',
        '& .MuiChip-icon': {
          color: 'white !important'
        }
      }}
    />
  );
};

export default RoleBadge;
