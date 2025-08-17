"use client";

import React from 'react';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '../integrations/supabase/client';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-soft border border-neutral-100 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-neutral-900 text-center mb-6">Welcome to ContentFlow</h1>
        <Auth
          supabaseClient={supabase}
          providers={[]} // You can add 'google', 'github', etc. here if configured in Supabase
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: '#6B8E23', // Sage color
                  brandAccent: '#8FBC8F', // Lighter sage for hover/focus
                },
              },
            },
          }}
          theme="light"
          redirectTo={window.location.origin} // Redirects to the app's root after successful login
        />
      </div>
    </div>
  );
};

export default Login;