/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'
import { create, getNumericDate } from "https://deno.land/x/djwt@v2.8/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    // Create a Supabase client with the user's auth token
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    )

    // Get the user from the session
    const { data: { user } } = await supabaseClient.auth.getUser()
    if (!user) throw new Error("User not found");

    const signingKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!signingKey) throw new Error("Service role key not found");

    // Create a JWT for Ayrshare, identifying the user by their ID
    // This JWT is short-lived (5 minutes) for security
    const jwt = await create({ alg: "HS256", typ: "JWT" }, {
      sub: user.id,
      exp: getNumericDate(60 * 5), // 5 minutes from now
    }, signingKey);

    return new Response(JSON.stringify({ jwt }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return new Response(JSON.stringify({ error: message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})