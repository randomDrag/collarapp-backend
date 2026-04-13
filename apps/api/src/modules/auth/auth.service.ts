import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { GoogleAuthDto } from './dto/google-auth.dto';
import { ERROR_CODES } from '@app/common/constants/error-codes.constants';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async googleAuth(dto: GoogleAuthDto) {
    // Verify Google token via Firebase Admin SDK
    // TODO: Implement Firebase token verification
    throw new Error('Not implemented yet');
  }

  async sendOtp(dto: SendOtpDto) {
    // Generate OTP, hash it, save to otp_verifications table
    // Send via Firebase Auth
    // TODO: Implement
    throw new Error('Not implemented yet');
  }

  async verifyOtp(dto: VerifyOtpDto) {
    // Verify OTP hash, return JWT tokens
    // TODO: Implement
    throw new Error('Not implemented yet');
  }

  async login(dto: LoginDto) {
    // B2B only — Email + Password
    // TODO: Implement
    throw new Error('Not implemented yet');
  }

  async refreshToken(dto: RefreshTokenDto) {
    // Verify refresh token, issue new access token
    // TODO: Implement
    throw new Error('Not implemented yet');
  }

  async logout(userId: string) {
    // Revoke refresh token
    // TODO: Implement
    throw new Error('Not implemented yet');
  }

  async getMe(userId: string) {
    return this.usersService.findById(userId);
  }

  private generateTokens(payload: any) {
    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn: '15m',
    });
    const refreshToken = this.jwtService.sign(
      { sub: payload.sub, token_family: payload.token_family },
      {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
        expiresIn: '30d',
      },
    );
    return { accessToken, refreshToken };
  }
}
