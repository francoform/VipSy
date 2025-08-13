// Client-side Supabase services
export * from './config';
export * from './auth';
export * from './profile';

// Re-export the main client
export { supabase as default } from './config';