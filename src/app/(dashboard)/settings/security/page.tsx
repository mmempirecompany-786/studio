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
import { Input } from '@/components/ui/input';

export default function SecuritySettingsPage() {
  return (
    <>
      <PageHeader
        title="Security Settings"
        description="Manage your application's security settings."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>
            Configure security settings for your application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="2fa" className="font-medium">Two-Factor Authentication (2FA)</Label>
              <p className="text-sm text-muted-foreground">Require a second authentication step for all staff.</p>
            </div>
            <Switch id="2fa" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
            <Input id="session-timeout" type="number" defaultValue={30} placeholder="e.g., 30" />
          </div>
          <Button>Save Security Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
