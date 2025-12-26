
'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Volume2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export const voices = [
    { value: 'algenib', label: 'Algenib (Female, Urdu/English)' },
    { value: 'achernar', label: 'Achernar (Female, English)' },
    { value: 'achird', label: 'Achird (Female, English)' },
    { value: 'algieba', label: 'Algieba (Male, English)' },
    { value: 'alnilam', label: 'Alnilam (Female, English)' },
    { value: 'aoede', label: 'Aoede (Female, English)' },
    { value: 'autonoe', label: 'Autonoe (Female, English)' },
    { value: 'callirrhoe', label: 'Callirrhoe (Female, English)' },
    { value: 'charon', label: 'Charon (Male, English)' },
    { value: 'despina', label: 'Despina (Female, English)' },
    { value: 'enceladus', label: 'Enceladus (Male, English)' },
    { value: 'erinome', label: 'Erinome (Female, English)' },
    { value: 'fenrir', label: 'Fenrir (Male, English)' },
    { value: 'gacrux', label: 'Gacrux (Male, English)' },
    { value: 'iapetus', label: 'Iapetus (Male, English)' },
    { value: 'kore', label: 'Kore (Female, English)' },
    { value: 'laomedeia', label: 'Laomedeia (Female, English)' },
    { value: 'leda', label: 'Leda (Female, English)' },
    { value: 'orus', label: 'Orus (Male, English)' },
    { value: 'puck', label: 'Puck (Male, English)' },
    { value: 'pulcherrima', label: 'Pulcherrima (Female, English)' },
    { value: 'rasalgethi', label: 'Rasalgethi (Male, English)' },
    { value: 'sadachbia', label: 'Sadachbia (Male, English)' },
    { value: 'sadaltager', label: 'Sadaltager (Male, English)' },
    { value: 'schedar', label: 'Schedar (Female, English)' },
    { value: 'sulafat', label: 'Sulafat (Male, English)' },
    { value: 'umbriel', label: 'Umbriel (Male, English)' },
    { value: 'vindemiatrix', label: 'Vindemiatrix (Female, English)' },
    { value: 'zephyr', label: 'Zephyr (Male, English)' },
    { value: 'zubenelgenubi', label: 'Zubenelgenubi (Male, English)' },
];

export const generalAlerts: { id: keyof typeof defaultSettings.general, label: string }[] = [
    { id: 'orderReady', label: 'Order Ready' },
    { id: 'orderServed', label: 'Order Served' },
    { id: 'orderComplete', label: 'Order Complete' },
    { id: 'stockSend', label: 'Stock Send' },
    { id: 'stockReceive', label: 'Stock Receive' },
    { id: 'demand', label: 'Demand' },
    { id: 'orderDelivery', label: 'Order Delivery' },
    { id: 'paymentPending', label: 'Payment Pending' },
];

type AlertConfig = {
    enabled: boolean;
    message: string;
}

export const defaultSettings = {
    voice: 'achernar',
    language: 'en-US',
    autoPlay: false,
    repeatDelay: 10, // in seconds
    overdueSeconds: 60,
    order: {
        newOrder: { enabled: true, message: 'New order, number {orderId}' },
        overdueOrder: { enabled: true, message: 'Warning: Order number {orderId} is overdue by {minutes} minutes.' },
    },
    general: {
        orderReady: { enabled: false, message: 'Order {orderId} is ready.' },
        orderServed: { enabled: false, message: 'Order {orderId} has been served.' },
        orderComplete: { enabled: false, message: 'Order {orderId} is complete.' },
        stockSend: { enabled: false, message: 'Stock has been sent.' },
        stockReceive: { enabled: false, message: 'Stock has been received.' },
        demand: { enabled: false, message: 'New demand received.' },
        orderDelivery: { enabled: false, message: 'Order {orderId} is out for delivery.' },
        paymentPending: { enabled: false, message: 'Payment for order {orderId} is pending.' },
    }
};

export default function VoiceSettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [testMessage, setTestMessage] = useState('This is a test message.');
  const [isTesting, setIsTesting] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const handleSettingChange = useCallback((
    category: 'order' | 'general' | 'voice' | 'language' | 'overdueSeconds' | 'autoPlay' | 'repeatDelay',
    key: string,
    field: 'enabled' | 'message' | 'value',
    value: boolean | string | number
) => {
    if (['voice', 'language', 'overdueSeconds', 'autoPlay', 'repeatDelay'].includes(category)) {
        // @ts-ignore
        setSettings(prev => ({ ...prev, [category]: value }));
        return;
    }

    setSettings(prev => ({
        ...prev,
        [category]: {
            ...prev[category],
            [key]: {
                // @ts-ignore
                ...prev[category][key],
                [field]: value
            }
        }
    }));
}, []);

  const handleTestVoice = async () => {
    if (!testMessage) {
        toast({
            variant: 'destructive',
            title: 'No Message',
            description: 'Please enter a message to test the voice.',
        });
        return;
    }
    setIsTesting(true);
    try {
        const { media } = await textToSpeech(testMessage, settings.voice);
        if (media && audioRef.current) {
            audioRef.current.src = media;
            audioRef.current.play();
        }
    } catch (error) {
        console.error("Failed to generate or play test speech", error);
        toast({
            variant: 'destructive',
            title: 'Test Failed',
            description: 'Could not generate or play the voice message.',
        });
    } finally {
        setIsTesting(false);
    }
  };
  
  useEffect(() => {
    const storedSettings = localStorage.getItem('voiceSettings');
    if (storedSettings) {
      // Merge with default settings to ensure new fields are present
      try {
        const parsed = JSON.parse(storedSettings);
         setSettings(prevSettings => ({
          ...defaultSettings,
          ...parsed,
          order: { ...defaultSettings.order, ...parsed.order },
          general: { ...defaultSettings.general, ...parsed.general },
      }));
      } catch(e) {
        console.error("Failed to parse voice settings, using defaults.", e);
        setSettings(defaultSettings);
      }
    }
  }, []);

  const handleSaveSettingsAndPersist = () => {
    localStorage.setItem('voiceSettings', JSON.stringify(settings));
    toast({
      title: 'Settings Saved!',
      description: 'Your voice notification preferences have been updated.',
    });
  };


  return (
    <>
      <audio ref={audioRef} />
      <PageHeader
        title="Voice Notification Settings"
        description="Manage voice alerts for the KDS."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>KDS & General Voice Alerts</CardTitle>
          <CardDescription>
            Configure when and how voice notifications are announced.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-md font-medium">Playback Settings</h3>
            <div className="rounded-lg border p-4 space-y-4">
               <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-play-voice" className="font-medium">
                    Enable Auto-Play
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically play voice alerts when they appear.
                  </p>
                </div>
                <Switch
                  id="auto-play-voice"
                  checked={settings.autoPlay}
                  onCheckedChange={(value) => handleSettingChange('autoPlay', '', 'value', value)}
                />
              </div>
               <div className="space-y-2">
                    <Label htmlFor="repeat-delay">Repeat Delay (seconds)</Label>
                    <Input
                        id="repeat-delay"
                        type="number"
                        value={settings.repeatDelay}
                        onChange={(e) => handleSettingChange('repeatDelay', '', 'value', parseInt(e.target.value, 10) || 0)}
                        className="max-w-xs"
                    />
                    <p className="text-sm text-muted-foreground">
                        Time in seconds to wait before repeating the voice alert. 0 for no repeat.
                    </p>
                </div>
            </div>
          </div>

          <Separator />
          
          <div className="space-y-4">
            <h3 className="text-md font-medium">Order Alerts</h3>
            <div className="rounded-lg border p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="new-order-voice" className="font-medium">
                    Announce New Orders
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Play a voice alert when a new order arrives on the KDS.
                  </p>
                </div>
                <Switch 
                  id="new-order-voice" 
                  checked={settings.order.newOrder.enabled}
                  onCheckedChange={(value) => handleSettingChange('order', 'newOrder', 'enabled', value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor="new-order-message">New Order Message</Label>
                <Input id="new-order-message" value={settings.order.newOrder.message} onChange={(e) => handleSettingChange('order', 'newOrder', 'message', e.target.value)} />
              </div>
            </div>
             <div className="rounded-lg border p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="overdue-order-voice" className="font-medium">
                    Announce Overdue Orders
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Play a voice alert when an order exceeds the time limit.
                  </p>
                </div>
                <Switch
                  id="overdue-order-voice"
                  checked={settings.order.overdueOrder.enabled}
                  onCheckedChange={(value) => handleSettingChange('order', 'overdueOrder', 'enabled', value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor="overdue-order-message">Overdue Order Message</Label>
                <Input id="overdue-order-message" value={settings.order.overdueOrder.message} onChange={(e) => handleSettingChange('order', 'overdueOrder', 'message', e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="overdue-time">Overdue Time (seconds)</Label>
              <Input
                id="overdue-time"
                type="number"
                value={settings.overdueSeconds}
                onChange={(e) => handleSettingChange('overdueSeconds', '', 'value', parseInt(e.target.value, 10) || 1)}
                placeholder="e.g., 60"
                className="max-w-xs"
              />
               <p className="text-sm text-muted-foreground">
                Set how long before an order is considered overdue.
              </p>
            </div>
          </div>
          
          <Separator />

          <div className="space-y-4">
            <h3 className="text-md font-medium">General Alerts</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {generalAlerts.map(alert => (
                    <div key={alert.id} className="rounded-lg border p-4 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className='space-y-0.5'>
                                <Label htmlFor={alert.id} className="font-medium">{alert.label}</Label>
                            </div>
                            <Switch
                                id={alert.id}
                                checked={settings.general[alert.id]?.enabled || false}
                                onCheckedChange={(value) => handleSettingChange('general', alert.id, 'enabled', value)}
                            />
                        </div>
                        <div className='space-y-2'>
                            <Label htmlFor={`${alert.id}-message`}>{alert.label} Message</Label>
                            <Input id={`${alert.id}-message`} value={settings.general[alert.id]?.message || ''} onChange={(e) => handleSettingChange('general', alert.id, 'message', e.target.value)} />
                        </div>
                    </div>
                ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-md font-medium">Voice & Language</h3>
             <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="voice-select">Voice</Label>
                    <Select value={settings.voice} onValueChange={(value) => handleSettingChange('voice', '', 'value', value)}>
                        <SelectTrigger id="voice-select">
                            <SelectValue placeholder="Select a voice" />
                        </SelectTrigger>
                        <SelectContent>
                            {voices.map(voice => (
                                <SelectItem key={voice.value} value={voice.value}>
                                    {voice.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="language-select">Language</Label>
                    <Select value={settings.language} onValueChange={(value) => handleSettingChange('language', '', 'value', value)}>
                        <SelectTrigger id="language-select">
                            <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="en-US">English (US)</SelectItem>
                            <SelectItem value="ur-PK">Urdu (Pakistan)</SelectItem>
                            <SelectItem value="hi-IN">Hindi (India)</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </div>
          </div>

          <Separator />
          
          <div className="space-y-4">
            <h3 className="text-md font-medium">Test Voice</h3>
             <div className="space-y-2">
                <Label htmlFor="test-message">Message</Label>
                <div className="flex gap-2">
                    <Input 
                        id="test-message"
                        placeholder="Enter a message to test..."
                        value={testMessage}
                        onChange={(e) => setTestMessage(e.target.value)}
                    />
                    <Button onClick={handleTestVoice} disabled={isTesting}>
                        {isTesting ? <Loader2 className="animate-spin" /> : <Volume2 />}
                        Test
                    </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                    Click test to play the message using the selected voice and language.
                </p>
            </div>
          </div>


          <Button onClick={handleSaveSettingsAndPersist}>Save Voice Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
