import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/require-permission.decorator';
import { ERROR_CODES } from '../constants/error-codes.constants';
import { SUPER_ADMIN_PERMISSION } from '../constants/permissions.constants';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredPermissions || requiredPermissions.length === 0) return true;

    const { user } = context.switchToHttp().getRequest();
    const userPermissions: string[] = user?.permissions || [];

    // Super admin has all permissions
    if (userPermissions.includes(SUPER_ADMIN_PERMISSION)) return true;

    const hasPermission = requiredPermissions.every((p) => userPermissions.includes(p));
    if (!hasPermission) throw new ForbiddenException(ERROR_CODES.COLLAR_ERR_004);
    return true;
  }
}
