'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PopupsSettingsPage() {
  return (
    <>
      <PageHeader
        title="Popups Settings"
        description="Manage popups and their templates."
      />
      <Card>
        <CardHeader>
          <CardTitle>Popups Settings</CardTitle>
          <CardDescription>
            Create and manage promotional or informational popups.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Popups settings interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
