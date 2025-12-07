# Role Hierarchy & Management

## Summary

Based on the frontend code analysis:

### ❌ **Admin does NOT create creators**

**Only Superadmin can manage user roles.**

## Role Management Access

1. **Superadmin** (Full Control)
   - ✅ Can access `/admin/roles` page
   - ✅ Can create new users (via email)
   - ✅ Can assign any role: `user`, `creator`, `admin`, `superadmin`
   - ✅ Can delete users
   - ✅ Can change any user's role

2. **Admin** (Event Management Only)
   - ❌ **Cannot** access `/admin/roles` page
   - ❌ **Cannot** create users
   - ❌ **Cannot** assign roles
   - ✅ Can manage events (create, update, delete)
   - ✅ Can view all events

3. **Creator** (Event Creation Only)
   - ❌ **Cannot** access `/admin/roles` page
   - ✅ Can create, update, and delete their own events

4. **User** (View Only)
   - ✅ Can view events
   - ✅ Can save events

## Frontend Implementation Details

### AdminRoles.jsx
- **Line 49**: Only accessible if `user?.role === 'superadmin'`
- **Line 32-46**: `handleAddUser` creates users with default role `'user'`
- Superadmin can then change the role using the UserTable component

### UserTable.jsx
- **Line 37-43**: `canChangeRole` function shows:
  - Superadmin can change any role
  - Admin can change roles of creators/users (but this is never used since admin can't access the page)
- **Line 45-54**: `getAvailableRoles` function shows:
  - Superadmin can assign: `user`, `admin`, `creator`
  - Admin can assign: `user`, `creator` (but admin can't access the page)

## Backend Implementation

The backend enforces:
- Only `superadmin` role can access `/api/users` endpoints
- Superadmin can create users via `POST /api/users`
- Superadmin can update user roles via `PUT /api/users/:id/role`
- Superadmin can delete users via `DELETE /api/users/:id`

## Conclusion

**The role hierarchy is:**
- **Superadmin** → Creates and manages all users (user, creator, admin, superadmin)
- **Admin** → Manages events only, cannot manage users
- **Creator** → Creates events only
- **User** → Views and saves events

**Admins do NOT create creators. Only Superadmin creates and assigns all roles.**

