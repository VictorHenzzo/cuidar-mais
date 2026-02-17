/**
 * Route names used throughout the app
 * Centralized to avoid hard-coding and ensure consistency
 */
export const Routes = {
    // Auth routes (for navigation)
    AUTH_WELCOME: '/auth/welcome',
    AUTH_LOGIN: '/auth/login',
    AUTH_SIGNUP: '/auth/signup',

    // Add more routes as you build the app
    // HOME: '/home',
    // MEDICINES: '/medicines',
    // PROFILE: '/profile',
} as const;

/**
 * Screen names for Stack.Screen configuration
 * (without leading slash)
 */
export const ScreenNames = {
    AUTH_WELCOME: 'auth/welcome',
    AUTH_LOGIN: 'auth/login',
    AUTH_SIGNUP: 'auth/signup',
} as const;

// Type-safe route names
export type RouteName = typeof Routes[keyof typeof Routes];
export type ScreenName = typeof ScreenNames[keyof typeof ScreenNames];
