// Assuming this is your src/app/page.tsx or similar

"use client";

import Chat from '@/components/Chat';
import { useDeviceId } from '@/hooks/useDeviceId';
import { JSX } from 'react';

export default function Home(): JSX.Element {
  const deviceId = useDeviceId();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-12 bg-base-200">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-primary">Joy</h1>
        <p className="py-6 text-lg">Your new best buddy is waiting to chat!</p>
      </div>

      {/* --- CORRECTED CONTAINER --- */}
      <div 
        className="
          card w-full max-w-4xl h-[75vh] 
          bg-base-100 shadow-xl mt-6 
          relative overflow-hidden
        "
      >
        {/*
          NOTE: We removed the card-body div that was wrapping the Chat component
          to prevent unwanted padding from interfering with the layout.
        */}
        {deviceId ? (
          <Chat deviceId={deviceId} />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="loading loading-dots loading-lg"></span>
          </div>
        )}
      </div>
    </main>
  );
}