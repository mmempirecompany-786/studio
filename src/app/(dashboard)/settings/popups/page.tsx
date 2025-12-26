
'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const POPUP_SETTINGS_KEY = 'popup-settings';

type PopupSettings = {
  enabled: boolean;
  content: string;
};

export default function PopupsSettingsPage() {
  const [settings, setSettings] = useState<PopupSettings>({
    enabled: false,
    content: '',
  });
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    try {
      const savedSettings = localStorage.getItem(POPUP_SETTINGS_KEY);
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error('Failed to load popup settings from local storage', error);
    }
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem(POPUP_SETTINGS_KEY, JSON.stringify(settings));
      toast({
        title: 'Popup Settings Saved',
        description: 'Your promotional popup settings have been updated.',
      });
    } catch (error) {
      console.error('Failed to save popup settings to local storage', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save your settings.',
      });
    }
  };

  const handleEnabledChange = (enabled: boolean) => {
    setSettings((prev) => ({ ...prev, enabled }));
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSettings((prev) => ({ ...prev, content: e.target.value }));
  };

  if (!isClient) {
    return null; // Or a loading skeleton
  }

  return (
    <>
      <PageHeader
        title="Popups Settings"
        description="Manage promotional popups."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Promotional Popup</CardTitle>
          <CardDescription>
            Create and manage popups for your customers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
           <div className="flex items-center justify-between rounded-lg border p-4">
                <div className='space-y-0.5'>
                    <Label htmlFor="enable-popup" className="font-medium">Enable Promotional Popup</Label>
                    <p className='text-sm text-muted-foreground'>Show a promotional popup to visitors.</p>
                </div>
                <Switch
                  id="enable-popup"
                  checked={settings.enabled}
                  onCheckedChange={handleEnabledChange}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="popup-content">Popup Content</Label>
                <Textarea
                  id="popup-content"
                  placeholder="Enter popup content (Markdown supported)."
                  rows={6}
                  value={settings.content}
                  onChange={handleContentChange}
                />
            </div>
          <Button onClick={handleSave}>Save Popup Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
