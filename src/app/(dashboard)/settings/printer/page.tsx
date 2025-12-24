'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PrinterSettingsPage() {
  return (
    <>
      <PageHeader
        title="Printer Settings"
        description="Manage printer configurations."
      />
      <Card>
        <CardHeader>
          <CardTitle>Printer Settings</CardTitle>
          <CardDescription>
            Configure printers for receipts and orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Printer settings interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
