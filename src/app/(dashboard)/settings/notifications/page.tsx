'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function NotificationSettingsPage() {
  return (
    <>
      <PageHeader
        title="Notification Settings"
        description="Manage notification preferences."
      />
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>
            Configure when and how to receive notifications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Notification settings interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
