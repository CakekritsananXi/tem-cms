/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  // Handle CORS preflight request
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    // Create a Supabase client with the service role key
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Get the inviting user's JWT from the request headers
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      throw new Error('Missing authorization header')
    }
    const jwt = authHeader.replace('Bearer ', '')
    const { data: { user: invitingUser }, error: userError } = await supabaseAdmin.auth.getUser(jwt)

    if (userError || !invitingUser) {
      throw new Error('Could not identify inviting user')
    }

    // Get the request body
    const { teamId, email, role } = await req.json()
    if (!teamId || !email || !role) {
      throw new Error('Missing required fields: teamId, email, role')
    }

    // Security Check: Verify the inviting user is an admin of the team
    const { data: membership, error: membershipError } = await supabaseAdmin
      .from('team_members')
      .select('role')
      .eq('team_id', teamId)
      .eq('user_id', invitingUser.id)
      .single()

    if (membershipError || !membership) {
      throw new Error('Inviting user is not a member of this team')
    }

    if (membership.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Only team admins can invite new members.' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Invite the new user
    const { error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: {
        invitation_details: {
          team_id: teamId,
          role: role,
          invited_by: invitingUser.id,
        }
      },
    })

    if (inviteError) {
      throw new Error(`Failed to invite user: ${inviteError.message}`)
    }

    return new Response(JSON.stringify({ message: 'Invitation sent successfully.' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (e) {
    const error = e as Error;
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})