/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// This function will be triggered by a cron job.
serve(async (_req: Request) => {
  try {
    // Create a Supabase admin client to access the database
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const now = new Date();

    // 1. Fetch all posts that are scheduled to be published now or in the past
    const { data: postsToPublish, error: fetchError } = await supabaseAdmin
      .from('posts')
      .select('*')
      .eq('status', 'scheduled')
      .lte('scheduled_at', now.toISOString());

    if (fetchError) throw fetchError;

    if (!postsToPublish || postsToPublish.length === 0) {
      return new Response(JSON.stringify({ message: "No posts to publish at this time." }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      });
    }

    const AYRSHARE_API_KEY = Deno.env.get('VITE_AYRSHARE_API_KEY');
    if (!AYRSHARE_API_KEY) throw new Error("Ayrshare API key not configured.");

    // 2. Process each post
    for (const post of postsToPublish) {
      // Prepare the payload for the Ayrshare API
      const ayrsharePayload = {
        post: post.content,
        platforms: post.target_accounts,
        mediaUrls: post.media_urls || [],
      };

      // 3. Send the post to Ayrshare
      const response = await fetch('https://app.ayrshare.com/api/post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${AYRSHARE_API_KEY}`
        },
        body: JSON.stringify(ayrsharePayload)
      });

      const ayrshareResponse = await response.json();

      if (!response.ok) {
        console.error(`Failed to publish post ${post.id} to Ayrshare:`, ayrshareResponse);
        // Optionally, update the post with an error status here
        continue; // Move to the next post
      }

      // 4. Update the post status in our database
      const { error: updateError } = await supabaseAdmin
        .from('posts')
        .update({
          status: 'published',
          published_at: new Date().toISOString(),
          ayrshare_response: ayrshareResponse,
        })
        .eq('id', post.id);

      if (updateError) {
        console.error(`Failed to update status for post ${post.id}:`, updateError);
      }
    }

    return new Response(JSON.stringify({ message: `Successfully processed ${postsToPublish.length} posts.` }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    console.error('Cron job error:', message);
    return new Response(JSON.stringify({ error: message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})