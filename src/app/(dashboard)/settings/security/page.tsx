'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SecuritySettingsPage() {
  return (
    <>
      <PageHeader
        title="Security Settings"
        description="Manage security preferences."
      />
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>
            Configure security settings for your application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Security settings interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
