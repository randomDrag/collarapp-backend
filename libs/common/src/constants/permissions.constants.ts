export const PERMISSIONS = {
  // Clinic permissions
  VIEW_APPOINTMENTS: 'VIEW_APPOINTMENTS',
  MANAGE_DOCTORS: 'MANAGE_DOCTORS',
  VIEW_REVENUE: 'VIEW_REVENUE',
  // Vet permissions
  MANAGE_PRESCRIPTIONS: 'MANAGE_PRESCRIPTIONS',
  MANAGE_SLOTS: 'MANAGE_SLOTS',
  // Organizer permissions
  CREATE_EVENT: 'CREATE_EVENT',
  MANAGE_EVENT: 'MANAGE_EVENT',
  // Super Admin
  SUPER_ADMIN: '*',
} as const;

export const buildPermission = (scope: string, scopeId: string, action: string) =>
  `COLLAR::${scope}:${scopeId}::${action}`;

export const SUPER_ADMIN_PERMISSION = 'COLLAR::*';
