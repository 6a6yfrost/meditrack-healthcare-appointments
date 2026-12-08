import axios from 'axios';

type AuthAction = 'login' | 'register';

export function getAuthErrorMessage(error: unknown, action: AuthAction): string {
  const fallback = action === 'login' ? 'Login failed. Please try again.' : 'Registration failed. Please try again.';
  if (!axios.isAxiosError(error)) return fallback;

  if (!error.response) {
    return 'Cannot reach the MediTrack API. Start the API server and check its database connection.';
  }

  const { status, data } = error.response;
  const message = data?.message;

  if (status >= 500) {
    return typeof message === 'string' && status === 503
      ? message
      : 'The API could not complete the request. Check PostgreSQL, DATABASE_URL, and whether database migrations have been applied.';
  }

  if (Array.isArray(message)) return message.filter((item): item is string => typeof item === 'string').join(', ') || fallback;
  if (typeof message === 'string') return message;
  return fallback;
}
