// Server-side Supabase services
export * from './config';
export * from './auth';
export * from './profile';

// Re-export the main client creation function
export { createClient as createServerClient } from './config';