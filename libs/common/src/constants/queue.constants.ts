export const QUEUES = {
  NOTIFICATIONS: 'notifications',
  REMINDERS: 'reminders',
  EMAILS: 'emails',
} as const;

export const JOBS = {
  SEND_PUSH: 'send_push',
  SEND_EMAIL: 'send_email',
  APPOINTMENT_REMINDER: 'appointment_reminder',
  VACCINATION_REMINDER: 'vaccination_reminder',
} as const;
