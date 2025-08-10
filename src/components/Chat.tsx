"use client";

import { useState, useEffect } from 'react';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';

// This is your custom component from before
import { MyAudioRenderer } from './AudioRenderer'; 

interface ChatProps {
  deviceId: string;
}

export default function Chat({ deviceId }: ChatProps) {
  const [token, setToken] = useState<string>("");

  useEffect(() => {
    // This logic to fetch the token stays the same
    (async () => {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
        if (!backendUrl) {
          throw new Error("Backend URL NEXT_PUBLIC_BACKEND_URL is not configured in .env.local");
        }
        
        const resp = await fetch(`${backendUrl}/get-token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deviceId, roomName: `toy-room-${deviceId}` }),
        });
        const data = await resp.json();
        setToken(data.token);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [deviceId]);

  useEffect(() => {
    console.log(token);
  }, [token])

  // Show a loading spinner while we fetch the token
  if (token === "") {
    return (
        <div className="flex flex-col items-center gap-4">
            <span className="loading loading-spinner loading-lg"></span>
            <p>Getting ready...</p>
        </div>
    );
  }

  return (
    <LiveKitRoom
      token={token}
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_WS_URL}
      connect={true}
      // Your custom audio renderer will handle remote audio
      audio={false} 
      video={false}
    >
      {/* The MyAudioRenderer component is now inside the LiveKitRoom context, 
        so useTracks() will work correctly.
      */}
      <MyAudioRenderer />

      {/* VideoConference is a pre-built component that provides controls 
        for microphone, camera, and screen share. We can use it for our UI.
      */}
      <VideoConference />
      
    </LiveKitRoom>
  );
}