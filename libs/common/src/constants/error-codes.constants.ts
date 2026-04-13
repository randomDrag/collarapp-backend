export const ERROR_CODES = {
  COLLAR_ERR_001: { code: 'COLLAR_ERR_001', message: 'Invalid or expired access token', statusCode: 401 },
  COLLAR_ERR_002: { code: 'COLLAR_ERR_002', message: 'OTP expired or invalid', statusCode: 400 },
  COLLAR_ERR_003: { code: 'COLLAR_ERR_003', message: 'OTP rate limit exceeded', statusCode: 429 },
  COLLAR_ERR_004: { code: 'COLLAR_ERR_004', message: 'Insufficient permissions', statusCode: 403 },
  COLLAR_ERR_005: { code: 'COLLAR_ERR_005', message: 'Resource not found', statusCode: 404 },
  COLLAR_ERR_006: { code: 'COLLAR_ERR_006', message: 'Slot already booked', statusCode: 409 },
  COLLAR_ERR_007: { code: 'COLLAR_ERR_007', message: 'Event full (max participants reached)', statusCode: 409 },
  COLLAR_ERR_008: { code: 'COLLAR_ERR_008', message: 'Payment failed', statusCode: 402 },
  COLLAR_ERR_009: { code: 'COLLAR_ERR_009', message: 'Vet/Clinic not approved yet', statusCode: 403 },
  COLLAR_ERR_010: { code: 'COLLAR_ERR_010', message: 'Validation error', statusCode: 400 },
  COLLAR_ERR_011: { code: 'COLLAR_ERR_011', message: 'User already exists', statusCode: 409 },
  COLLAR_ERR_012: { code: 'COLLAR_ERR_012', message: 'Refresh token revoked or expired', statusCode: 401 },
} as const;
