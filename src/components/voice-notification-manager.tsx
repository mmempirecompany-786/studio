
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

export function VoiceNotificationManager() {
  const { orders } = useAppData();
  const prevOrders = usePrevious(orders);
  const [settings, setSettings] = useState(defaultSettings);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const repeatCountRef = useRef(0);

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
    setIsLoadingAudio(toastId);
    try {
        const { media } = await textToSpeech(text, voice);
        if (media && audioRef.current) {
            audioRef.current.src = media;
            repeatCountRef.current = settings.repeatCount;

            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
              playPromise.catch(error => {
                console.error("Audio play failed:", error);
                // In some browsers, autoplay is blocked. The user might need to interact first.
                // The manual play button in the toast serves as a fallback.
              });
            }
        }
    } catch (error) {
        console.error("Failed to play audio:", error);
    } finally {
        setIsLoadingAudio(null);
    }
  };
  
  // Effect to handle audio repetition
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleAudioEnd = () => {
      if (repeatCountRef.current > 1) {
        repeatCountRef.current -= 1;
        audio.play();
      }
    };

    audio.addEventListener('ended', handleAudioEnd);
    return () => {
      audio.removeEventListener('ended', handleAudioEnd);
    };
  }, []);

  const triggerToast = (message: string) => {
    const toastId = `voice-toast-${Date.now()}`;
    
    // Auto-play if enabled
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

    // Check for new orders
    if (settings.order.newOrder.enabled) {
        const newOrders = orders.filter(o => !prevOrders.find(po => po.id === o.id));
        newOrders.forEach(order => {
            const message = settings.order.newOrder.message.replace('{orderId}', order.id.split('-')[1]);
            triggerToast(message);
        });
    }

    // Check for overdue orders
    if (settings.order.overdueOrder.enabled) {
      orders.forEach(order => {
        if (order.status === 'New' || order.status === 'In Progress') {
          const orderTime = new Date(order.createdAt).getTime();
          const now = new Date().getTime();
          const minutesDiff = (now - orderTime) / (1000 * 60);

          if (minutesDiff >= settings.overdueMinutes) {
            const prevOrder = prevOrders.find(po => po.id === order.id);
            // Check if it just became overdue
            if (prevOrder) {
                const prevMinutesDiff = (now - new Date(prevOrder.createdAt).getTime()) / (1000 * 60);
                if(prevMinutesDiff < settings.overdueMinutes) {
                     const message = settings.order.overdueOrder.message
                        .replace('{orderId}', order.id.split('-')[1])
                        .replace('{minutes}', String(settings.overdueMinutes));
                     triggerToast(message);
                }
            }
          }
        }
      });
    }
    
    // Check for other status changes
    orders.forEach(order => {
        const prevOrder = prevOrders.find(po => po.id === order.id);
        if (prevOrder && prevOrder.status !== order.status) {
            const statusKey = Object.keys(settings.general).find(k => k.toLowerCase().includes(order.status.toLowerCase().replace(' ', '')));
            if (statusKey) {
                // @ts-ignore
                const alertConfig = settings.general[statusKey];
                if (alertConfig && alertConfig.enabled) {
                    const message = alertConfig.message.replace('{orderId}', order.id.split('-')[1]);
                    triggerToast(message);
                }
            }
        }
    });

  }, [orders, prevOrders, settings, isClient]);

  // Interval check for overdue orders (in case orders don't update but time passes)
  useEffect(() => {
    if (!isClient || !settings.order.overdueOrder.enabled) return;

    const interval = setInterval(() => {
        orders.forEach(order => {
            if (order.status === 'New' || order.status === 'In Progress') {
                const orderTime = new Date(order.createdAt).getTime();
                const now = new Date().getTime();
                const minutesDiff = (now - orderTime) / (1000 * 60);

                // This logic is tricky to prevent spamming. We'd need to track which orders have been announced as overdue.
                // For simplicity, we will rely on the order state change check for now.
                // A more robust solution would involve a separate state for tracking announced overdue orders.
            }
        });
    }, 60 * 1000); // Check every minute

    return () => clearInterval(interval);
  }, [orders, settings, isClient]);


  return <audio ref={audioRef} />;
}

    