import { JwtService } from '@nestjs/jwt';

export const decodeAccessToken = (token: string, jwtService: JwtService) => {
  try {
    return jwtService.decode(token);
  } catch {
    return null;
  }
};
