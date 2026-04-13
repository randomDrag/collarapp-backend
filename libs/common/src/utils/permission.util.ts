import { SUPER_ADMIN_PERMISSION } from '../constants/permissions.constants';

export const checkPermission = (
  userPermissions: string[],
  required: string,
): boolean => {
  if (userPermissions.includes(SUPER_ADMIN_PERMISSION)) return true;
  return userPermissions.includes(required);
};
