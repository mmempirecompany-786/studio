
'use client';

import { useEffect, useRef, useState } from 'react';
import { useAppData } from '@/lib/app-data';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Loader2, Play } from 'lucide-react';
import { defaultSettings } from '@/app/(dashboard)/settings/voice/page';
import type { Order } from '@/types';

// Custom hook to track previous state
function usePrevious<T>(value: T) {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

const audioCache = new Map<string, string>();

export function VoiceNotificationManager() {
  const { orders } = useAppData();
  const prevOrders = usePrevious(orders);
  const [settings, setSettings] = useState(defaultSettings);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const repeatTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setIsClient(true);
    const storedSettings = localStorage.getItem('voiceSettings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
        // Deep merge to ensure all default keys exist
        setSettings(prev => ({
            ...defaultSettings,
            ...parsed,
            order: { ...defaultSettings.order, ...parsed.order },
            general: { ...defaultSettings.general, ...parsed.general },
        }));
      } catch (e) {
        console.error("Failed to parse voice settings, using defaults.", e);
      }
    }
  }, []);
  
  const playAudio = async (text: string, voice: string, toastId: string) => {
    if (repeatTimeoutRef.current) {
        clearTimeout(repeatTimeoutRef.current);
    }
    setIsLoadingAudio(toastId);
    try {
        let mediaUrl: string | undefined;

        // Check cache first
        const cacheKey = `${text}|${voice}`;
        if (audioCache.has(cacheKey)) {
            mediaUrl = audioCache.get(cacheKey);
        } else {
            const { media } = await textToSpeech(text, voice);
            if (media) {
                mediaUrl = media;
                audioCache.set(cacheKey, media); // Save to cache
            }
        }
        
        if (mediaUrl && audioRef.current) {
            audioRef.current.src = mediaUrl;
            
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
              playPromise.catch(error => {
                console.error("Audio play failed:", error);
              });
            }
        }
    } catch (error) {
        console.error("Failed to play audio:", error);
    } finally {
        setIsLoadingAudio(null);
    }
  };
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleAudioEnd = () => {
      if (settings.repeatDelay > 0) {
        repeatTimeoutRef.current = setTimeout(() => {
          audio.play().catch(e => console.error("Repeat audio play failed:", e));
        }, settings.repeatDelay * 1000);
      }
    };

    audio.addEventListener('ended', handleAudioEnd);
    return () => {
      audio.removeEventListener('ended', handleAudioEnd);
      if (repeatTimeoutRef.current) {
        clearTimeout(repeatTimeoutRef.current);
      }
    };
  }, [settings.repeatDelay]);

  const triggerToast = (message: string) => {
    const toastId = `voice-toast-${Date.now()}`;
    
    if (settings.autoPlay) {
      playAudio(message, settings.voice, toastId);
    }

    toast({
        id: toastId,
        title: "Voice Notification",
        description: message,
        duration: 10000, // 10 seconds
        action: (
            <Button
              variant="outline"
              size="sm"
              onClick={() => playAudio(message, settings.voice, toastId)}
              disabled={isLoadingAudio === toastId}
            >
              {isLoadingAudio === toastId ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              <span className="sr-only">Play</span>
            </Button>
        ),
    })
  }

  useEffect(() => {
    if (!isClient || !prevOrders || !orders) return;

    if (settings.order.newOrder.enabled) {
        const newOrders = orders.filter(o => !prevOrders.find(po => po.id === o.id));
        newOrders.forEach(order => {
            const message = settings.order.newOrder.message.replace('{orderId}', order.token);
            triggerToast(message);
        });
    }

    if (settings.order.overdueOrder.enabled) {
      orders.forEach(order => {
        if (order.status === 'New' || order.status === 'In Progress') {
          const orderTime = new Date(order.createdAt).getTime();
          const now = new Date().getTime();
          const secondsDiff = (now - orderTime) / 1000;

          if (secondsDiff >= settings.overdueSeconds) {
            const prevOrder = prevOrders.find(po => po.id === order.id);
            if (prevOrder) {
                const prevSecondsDiff = (now - new Date(prevOrder.createdAt).getTime()) / 1000;
                if(prevSecondsDiff < settings.overdueSeconds) {
                     const message = settings.order.overdueOrder.message
                        .replace('{orderId}', order.token)
                        .replace('{minutes}', String(Math.floor(settings.overdueSeconds / 60))); // Keep message in minutes for simplicity
                     triggerToast(message);
                }
            }
          }
        }
      });
    }
    
    orders.forEach(order => {
        const prevOrder = prevOrders.find(po => po.id === order.id);
        if (prevOrder && prevOrder.status !== order.status) {
            const statusKey = Object.keys(settings.general).find(k => k.toLowerCase().includes(order.status.toLowerCase().replace(' ', '')));
            if (statusKey) {
                // @ts-ignore
                const alertConfig = settings.general[statusKey];
                if (alertConfig && alertConfig.enabled) {
                    const message = alertConfig.message.replace('{orderId}', order.token);
                    triggerToast(message);
                }
            }
        }
    });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orders, isClient, settings]);

  useEffect(() => {
    if (!isClient || !settings.order.overdueOrder.enabled) return;

    const interval = setInterval(() => {
        orders.forEach(order => {
            if (order.status === 'New' || order.status === 'In Progress') {
                const orderTime = new Date(order.createdAt).getTime();
                const now = new Date().getTime();
                const secondsDiff = (now - orderTime) / 1000;
            }
        });
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, [orders, settings, isClient]);


  return <audio ref={audioRef} />;
}
