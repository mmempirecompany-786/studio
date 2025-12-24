'use client';

import { useState, useRef } from 'react';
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

const voices = [
    { value: 'achernar', label: 'Achernar (Female)' },
    { value: 'achird', label: 'Achird (Female)' },
    { value: 'algenib', label: 'Algenib (Female)' },
    { value: 'algieba', label: 'Algieba (Male)' },
    { value: 'alnilam', label: 'Alnilam (Female)' },
    { value: 'aoede', label: 'Aoede (Female)' },
    { value: 'autonoe', label: 'Autonoe (Female)' },
    { value: 'callirrhoe', label: 'Callirrhoe (Female)' },
    { value: 'charon', label: 'Charon (Male)' },
    { value: 'despina', label: 'Despina (Female)' },
    { value: 'enceladus', label: 'Enceladus (Male)' },
    { value: 'erinome', label: 'Erinome (Female)' },
    { value: 'fenrir', label: 'Fenrir (Male)' },
    { value: 'gacrux', label: 'Gacrux (Male)' },
    { value: 'iapetus', label: 'Iapetus (Male)' },
    { value: 'kore', label: 'Kore (Female)' },
    { value: 'laomedeia', label: 'Laomedeia (Female)' },
    { value: 'leda', label: 'Leda (Female)' },
    { value: 'orus', label: 'Orus (Male)' },
    { value: 'puck', label: 'Puck (Male)' },
    { value: 'pulcherrima', label: 'Pulcherrima (Female)' },
    { value: 'rasalgethi', label: 'Rasalgethi (Male)' },
    { value: 'sadachbia', label: 'Sadachbia (Male)' },
    { value: 'sadaltager', label: 'Sadaltager (Male)' },
    { value: 'schedar', label: 'Schedar (Female)' },
    { value: 'sulafat', label: 'Sulafat (Male)' },
    { value: 'umbriel', label: 'Umbriel (Male)' },
    { value: 'vindemiatrix', label: 'Vindemiatrix (Female)' },
    { value: 'zephyr', label: 'Zephyr (Male)' },
    { value: 'zubenelgenubi', label: 'Zubenelgenubi (Male)' },
];

const generalAlerts: { id: keyof typeof defaultSettings.general, label: string }[] = [
    { id: 'orderReady', label: 'Order Ready' },
    { id: 'orderServe', label: 'Order Serve' },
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

const defaultSettings = {
    order: {
        newOrder: { enabled: true, message: 'نیا آرڈر, نمبر {orderId}' },
        overdueOrder: { enabled: true, message: 'انتباہ: آرڈر نمبر {orderId} کو {minutes} منٹ سے زیادہ ہو گیا ہے۔' },
    },
    general: {
        orderReady: { enabled: false, message: 'Order {orderId} is ready.' },
        orderServe: { enabled: false, message: 'Order {orderId} is being served.' },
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

  const handleSettingChange = (
    category: 'order' | 'general', 
    key: string,
    field: 'enabled' | 'message',
    value: boolean | string
) => {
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
};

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
        const { media } = await textToSpeech(testMessage);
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
  
  const handleSaveSettings = () => {
    // In a real application, you would save these settings to a backend or localStorage.
    console.log("Saving settings:", settings);
    toast({
      title: "Settings Saved!",
      description: "Your voice notification preferences have been updated.",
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
              <Label htmlFor="overdue-time">Overdue Time (minutes)</Label>
              <Input
                id="overdue-time"
                type="number"
                defaultValue={1}
                placeholder="e.g., 5"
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
                                checked={settings.general[alert.id].enabled}
                                onCheckedChange={(value) => handleSettingChange('general', alert.id, 'enabled', value)}
                            />
                        </div>
                        <div className='space-y-2'>
                            <Label htmlFor={`${alert.id}-message`}>{alert.label} Message</Label>
                            <Input id={`${alert.id}-message`} value={settings.general[alert.id].message} onChange={(e) => handleSettingChange('general', alert.id, 'message', e.target.value)} />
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
                    <Select defaultValue="algenib">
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
                    <Select defaultValue="ur-PK">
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


          <Button onClick={handleSaveSettings}>Save Voice Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
