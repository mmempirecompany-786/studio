'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function PopupsSettingsPage() {
  return (
    <>
      <PageHeader
        title="Popups Settings"
        description="Manage popups and their templates for promotions."
        backHref="/settings"
      >
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Popup
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Promotional Popup</CardTitle>
          <CardDescription>
            Create and manage popups to show to your customers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
           <div className="flex items-center justify-between rounded-lg border p-4">
                <div className='space-y-0.5'>
                    <Label htmlFor="enable-popup" className="font-medium">Enable Promotional Popup</Label>
                    <p className='text-sm text-muted-foreground'>Show a promotional popup to website visitors.</p>
                </div>
                <Switch id="enable-popup" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="popup-content">Popup Content</Label>
                <Textarea id="popup-content" placeholder="Enter the content for your popup. You can use Markdown." rows={6} />
            </div>
          <Button>Save Popup Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
