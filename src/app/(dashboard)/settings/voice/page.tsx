'use client';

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

export default function VoiceSettingsPage() {
  return (
    <>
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
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="new-order-voice" className="font-medium">
                  Announce New Orders
                </Label>
                <p className="text-sm text-muted-foreground">
                  Play a voice alert when a new order arrives on the KDS.
                </p>
              </div>
              <Switch id="new-order-voice" defaultChecked />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="overdue-order-voice" className="font-medium">
                  Announce Overdue Orders
                </Label>
                <p className="text-sm text-muted-foreground">
                  Play a voice alert when an order exceeds the time limit.
                </p>
              </div>
              <Switch id="overdue-order-voice" defaultChecked />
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
          
          <div className="space-y-4">
            <h3 className="text-md font-medium">General Alerts</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="order-ready" className="font-medium">Order Ready</Label>
                    </div>
                    <Switch id="order-ready" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="order-serve" className="font-medium">Order Serve</Label>
                    </div>
                    <Switch id="order-serve" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="order-complete" className="font-medium">Order Complete</Label>
                    </div>
                    <Switch id="order-complete" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="stock-send" className="font-medium">Stock Send</Label>
                    </div>
                    <Switch id="stock-send" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="stock-receive" className="font-medium">Stock Receive</Label>
                    </div>
                    <Switch id="stock-receive" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="demand" className="font-medium">Demand</Label>
                    </div>
                    <Switch id="demand" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="order-delivery" className="font-medium">Order Delivery</Label>
                    </div>
                    <Switch id="order-delivery" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="payment-pending" className="font-medium">Payment Pending</Label>
                    </div>
                    <Switch id="payment-pending" />
                </div>
            </div>
          </div>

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

          <Button>Save Voice Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
