// src/components/AudioRenderer.tsx

import React, { useEffect, useRef } from 'react';
import { useTracks } from '@livekit/components-react';
import { Track } from 'livekit-client';
import type { TrackReference } from '@livekit/components-react';

// This helper component attaches a track to an <audio> element
const AudioTrackComponent: React.FC<{ trackRef: TrackReference }> = ({ trackRef }) => {
  const audioEl = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const el = audioEl.current;
    if (el) {
      trackRef.publication.track?.attach(el);
      if (trackRef.participant.isLocal) {
        el.muted = true; // mute local audio to prevent loopback
      }
    }
    return () => {
      trackRef.publication.track?.detach();
    };
  }, [trackRef]);

  return <audio ref={audioEl} />;
};


// This is the main component that renders all remote audio tracks
export const MyAudioRenderer = () => {
  // Use the useTracks hook to get all remote audio tracks
  const tracks = useTracks([Track.Source.Microphone]);
  const remoteTracks = tracks.filter(
    (trackRef) => !trackRef.participant.isLocal // exclude yourself
  );

  return (
    <>
      {remoteTracks.map((trackRef) => (
        <AudioTrackComponent key={trackRef.publication.trackSid} trackRef={trackRef} />
      ))}
    </>
  );
};