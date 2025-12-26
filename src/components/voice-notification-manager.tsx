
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
const debounceTimeouts = new Map<string, NodeJS.Timeout>();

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
  
  const playAudio = async (text: string, voice: string, toastId: string, cacheKeyTemplate: string) => {
    if (repeatTimeoutRef.current) {
        clearTimeout(repeatTimeoutRef.current);
    }

    // Client-side guard for API key
    const hasApiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || (typeof window !== 'undefined' && (window as any).GEMINI_API_KEY);
    if (!hasApiKey) {
        console.warn("Skipping TTS: GEMINI_API_KEY is not set on the client.");
        return;
    }

    setIsLoadingAudio(toastId);
    try {
        let mediaUrl: string | undefined;

        // Use the template as the cache key
        const cacheKey = `${cacheKeyTemplate}|${voice}`;
        if (audioCache.has(cacheKey)) {
            mediaUrl = audioCache.get(cacheKey);
        } else {
            // Debounce API calls for the same template
            if (debounceTimeouts.has(cacheKey)) {
                clearTimeout(debounceTimeouts.get(cacheKey));
            }
            const timeoutId = setTimeout(async () => {
                const { media } = await textToSpeech(text, voice);
                if (media) {
                    mediaUrl = media;
                    audioCache.set(cacheKey, media);
                    if (audioRef.current && mediaUrl) {
                        audioRef.current.src = mediaUrl;
                        audioRef.current.play().catch(e => console.error("Audio play failed after fetch:", e));
                    }
                }
                debounceTimeouts.delete(cacheKey);
            }, 500); // 500ms debounce window
            debounceTimeouts.set(cacheKey, timeoutId);
            return; // Exit early, the debounced call will handle playback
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
        // Only stop loading if not debouncing
        if (!debounceTimeouts.has(`${cacheKeyTemplate}|${voice}`)) {
            setIsLoadingAudio(null);
        }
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

  const triggerToast = (message: string, template: string) => {
    const toastId = `voice-toast-${Date.now()}`;
    
    toast({
        id: toastId,
        title: "Voice Notification",
        description: message,
        duration: 10000,
        action: (
            <Button
              variant="outline"
              size="sm"
              onClick={() => playAudio(message, settings.voice, toastId, template)}
              disabled={isLoadingAudio === toastId}
            >
              {isLoadingAudio === toastId ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              <span className="sr-only">Play</span>
            </Button>
        ),
    });

    if (settings.autoPlay) {
      playAudio(message, settings.voice, toastId, template);
    }
  }

  useEffect(() => {
    if (!isClient || !prevOrders || !orders) return;

    if (settings.order.newOrder.enabled) {
        const newOrders = orders.filter(o => !prevOrders.find(po => po.id === o.id));
        newOrders.forEach(order => {
            const messageTemplate = settings.order.newOrder.message;
            const finalMessage = messageTemplate.replace('{orderId}', order.token);
            triggerToast(finalMessage, messageTemplate);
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
                     const messageTemplate = settings.order.overdueOrder.message;
                     const finalMessage = messageTemplate
                        .replace('{orderId}', order.token)
                        .replace('{minutes}', String(Math.floor(secondsDiff / 60)));
                     triggerToast(finalMessage, messageTemplate);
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
                    const messageTemplate = alertConfig.message;
                    const finalMessage = messageTemplate.replace('{orderId}', order.token);
                    triggerToast(finalMessage, messageTemplate);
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
                // This is just to trigger re-evaluation in the main effect
            }
        });
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, [orders, settings, isClient]);


  return <audio ref={audioRef} />;
}
