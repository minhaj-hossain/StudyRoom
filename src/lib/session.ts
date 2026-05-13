import { SessionOptions } from 'iron-session';

export interface SessionData {
  isAdmin: boolean;
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD || 'complex_password_at_least_32_characters_long',
  cookieName: 'studyroom_admin_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
};
