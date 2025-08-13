// Google OAuth Service
export const GOOGLE_OAUTH_CONFIG = {
  clientId: '1097762084217-4t157m2blau5468mfujmi51mmttt3b6q.apps.googleusercontent.com',
  clientSecret: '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',
  redirectUri: process.env.NODE_ENV === 'production' 
    ? 'https://votre-domaine.com/auth/callback' 
    : 'http://localhost:3000/auth/callback'
};

export const signInWithGoogle = () => {
  const params = new URLSearchParams({
    client_id: GOOGLE_OAUTH_CONFIG.clientId,
    redirect_uri: GOOGLE_OAUTH_CONFIG.redirectUri,
    response_type: 'code',
    scope: 'openid profile email',
    access_type: 'offline',
    prompt: 'consent'
  });

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  window.location.href = authUrl;
};

// For Supabase integration (if you want to use Supabase with Google)
import { supabase } from './supabase/client/config';

export const signInWithGoogleSupabase = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    }
  });

  if (error) {
    console.error('Error signing in with Google:', error);
    throw error;
  }

  return data;
};