/**
 * Route names used throughout the app
 * Centralized to avoid hard-coding and ensure consistency
 */
export const Routes = {
    AUTH_WELCOME: '/auth/welcome',
    AUTH_LOGIN: '/auth/login',
    AUTH_SIGNUP: '/auth/signup',
    AUTH_PROFILE_SETUP: '/auth/profile-setup',

} as const;

/**
 * Screen names for Stack.Screen configuration
 * (without leading slash)
 */
export const ScreenNames = {
    AUTH_WELCOME: 'auth/welcome',
    AUTH_LOGIN: 'auth/login',
    AUTH_SIGNUP: 'auth/signup',
    AUTH_PROFILE_SETUP: 'auth/profile-setup',
} as const;