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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function InvoiceSettingsPage() {
  return (
    <>
      <PageHeader
        title="Invoice Settings"
        description="Manage invoice configurations and templates."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Invoice Configuration</CardTitle>
          <CardDescription>
            Customize your invoice appearance and details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="invoice-prefix">Invoice Prefix</Label>
            <Input id="invoice-prefix" placeholder="e.g., INV-" defaultValue="INV-" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo-upload">Company Logo</Label>
            <Input id="logo-upload" type="file" />
            <p className='text-sm text-muted-foreground'>Upload a logo to appear on your invoices.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="invoice-footer">Invoice Footer Text</Label>
            <Textarea id="invoice-footer" placeholder="e.g., Thank you for your business!" rows={3} />
          </div>
          <Button>Save Invoice Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
