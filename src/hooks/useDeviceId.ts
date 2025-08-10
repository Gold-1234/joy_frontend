import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useDeviceId = (): string | null => {
  const [deviceId, setDeviceId] = useState<string | null>(null);

  useEffect(() => {
    // This check ensures localStorage is only accessed on the client-side
    if (typeof window !== 'undefined') {
      let id = localStorage.getItem('ai-toy-deviceId');
      if (!id) {
        id = uuidv4();
        localStorage.setItem('ai-toy-deviceId', id);
      }
      setDeviceId(id);
    }
  }, []);

  return deviceId;
};