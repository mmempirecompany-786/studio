'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function EmailSettingsPage() {
  return (
    <>
      <PageHeader
        title="Email Settings"
        description="Manage email settings and templates."
      />
      <Card>
        <CardHeader>
          <CardTitle>Email Settings</CardTitle>
          <CardDescription>
            Configure email providers and manage templates.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Email settings interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
