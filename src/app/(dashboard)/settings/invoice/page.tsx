'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function InvoiceSettingsPage() {
  return (
    <>
      <PageHeader
        title="Invoice Settings"
        description="Manage invoice configurations."
      />
      <Card>
        <CardHeader>
          <CardTitle>Invoice Settings</CardTitle>
          <CardDescription>
            Configure invoice templates and numbering.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Invoice settings interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
