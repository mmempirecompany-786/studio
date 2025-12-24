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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download, PlusCircle } from 'lucide-react';
import { Label } from '@/components/ui/label';

export default function PrinterSettingsPage() {
  return (
    <>
      <PageHeader
        title="Printer Settings"
        description="Manage printers for receipts and kitchen orders."
        backHref="/settings"
      >
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Printer
        </Button>
      </PageHeader>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Connected Printers</CardTitle>
            <CardDescription>
              Configure printers for different types of orders.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                   <div className="space-y-2">
                      <Label htmlFor="kitchen-printer">Kitchen Printer</Label>
                      <Select>
                          <SelectTrigger id="kitchen-printer">
                              <SelectValue placeholder="Select a printer" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="epson-tm-t88vi">Epson TM-T88VI (Kitchen)</SelectItem>
                              <SelectItem value="star-tsp100">Star TSP100 (Bar)</SelectItem>
                              <SelectItem value="pospro">pospro</SelectItem>
                          </SelectContent>
                      </Select>
                   </div>
                   <div className="space-y-2">
                      <Label htmlFor="receipt-printer">Receipt Printer</Label>
                      <Select>
                          <SelectTrigger id="receipt-printer">
                              <SelectValue placeholder="Select a printer" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="epson-tm-t88vi">Epson TM-T88VI (Kitchen)</SelectItem>
                              <SelectItem value="star-tsp100">Star TSP100 (Bar)</SelectItem>
                              <SelectItem value="pospro">pospro</SelectItem>
                          </SelectContent>
                      </Select>
                   </div>
              </div>
            <Button>Save Printer Settings</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Direct Print Setup</CardTitle>
            <CardDescription>
              Download and install the utility to enable direct printing from this application to your configured printers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a href="/placeholder-download.zip" download>
                <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Download Utility
                </Button>
            </a>
            <p className="text-xs text-muted-foreground mt-2">
                Supports Windows, macOS, and Linux.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
