
'use client';

import { useState }from 'react';
import Image from 'next/image';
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
import { Switch } from '@/components/ui/switch';
import { ImageIcon } from 'lucide-react';

export default function GeneralSettingsPage() {
  const [logoUrl, setLogoUrl] = useState('https://picsum.photos/seed/restaurantlogo/100/100');
  
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <PageHeader
        title="General Settings"
        description="Manage your restaurant's general settings."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Restaurant Information</CardTitle>
          <CardDescription>
            Update your restaurant's public details here.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Restaurant Logo</Label>
            <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-md border flex items-center justify-center bg-muted overflow-hidden">
                    {logoUrl ? (
                    <Image src={logoUrl} alt="Restaurant logo" width={96} height={96} className="object-contain w-full h-full" />
                    ) : (
                    <ImageIcon className="h-10 w-10 text-muted-foreground" />
                    )}
                </div>
                <Input
                    type="file"
                    accept="image/*"
                    className="flex-1"
                    onChange={handleLogoUpload}
                />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="restaurant-name">Restaurant Name</Label>
            <Input id="restaurant-name" placeholder="Your restaurant's name" defaultValue="FastFood Admin" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="restaurant-address">Address</Label>
            <Input id="restaurant-address" placeholder="e.g. 123 Main St, Anytown, USA" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="restaurant-phone">Phone Number</Label>
            <Input id="restaurant-phone" type="tel" placeholder="e.g. (123) 456-7890" />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="online-ordering" defaultChecked />
            <Label htmlFor="online-ordering">Accept Online Orders</Label>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
    </>
  );
}
