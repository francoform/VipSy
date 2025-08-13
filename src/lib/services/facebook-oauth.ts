import { supabase } from './supabase/client/config';

/**
 * Sign in with Facebook using Supabase OAuth
 * Requires Facebook provider to be enabled in Supabase dashboard
 */
export const signInWithFacebookSupabase = async () => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'facebook',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error('Facebook sign-in error:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error signing in with Facebook:', error);
    throw error;
  }
};

/**
 * Sign out user
 */
export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};