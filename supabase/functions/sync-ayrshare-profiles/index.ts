/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    // Create a Supabase client with the user's auth token to get the user ID
    const userClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    );
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) throw new Error("User not found");

    // Create a Supabase admin client to perform database operations
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const AYRSHARE_API_KEY = Deno.env.get('VITE_AYRSHARE_API_KEY');
    if (!AYRSHARE_API_KEY) throw new Error("Ayrshare API key not configured.");

    // Fetch profiles from Ayrshare API using the user's ID as the primary key
    const response = await fetch('https://app.ayrshare.com/api/profiles', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AYRSHARE_API_KEY}`
      },
      body: JSON.stringify({ primaryKey: user.id })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Ayrshare API error: ${errorData.message || 'Failed to fetch profiles'}`);
    }

    const { profiles } = await response.json();

    if (profiles && profiles.length > 0) {
      const profilesToUpsert = profiles.map((profile: any) => ({
        user_id: user.id,
        platform: profile.platform,
        username: profile.userName,
        profile_url: profile.profileUrl,
        avatar_url: profile.profileImage,
        ayrshare_profile_key: profile.profileKey,
      }));

      // Upsert the profiles into the social_accounts table
      const { error: upsertError } = await supabaseAdmin
        .from('social_accounts')
        .upsert(profilesToUpsert, { onConflict: 'user_id,platform' });

      if (upsertError) throw upsertError;
    }

    return new Response(JSON.stringify({ message: "Profiles synced successfully" }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return new Response(JSON.stringify({ error: message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})