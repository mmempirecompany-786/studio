

'use client';

import { useState, useEffect, useCallback }from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Settings, ImageIcon, Mail, Printer, Bell, Speaker, ListOrdered, FileText, CreditCard, MessageSquare, Shield, CookingPot, PlusCircle, MoreHorizontal, Trash2, LayoutGrid, Palette, Lock, Wallet } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useAppData } from '@/lib/app-data';
import { useFieldArray, useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from '@/components/ui/dialog';
import type { Kitchen, Order, Transaction } from '@/types';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { voices, defaultSettings, generalAlerts } from '@/app/(dashboard)/settings/voice/page';
import { ArrowDownLeft, ArrowUpRight, DollarSign, MinusCircle } from 'lucide-react';
import { OrderDate } from '../../orders/pending/order-date';
import { Badge } from '@/components/ui/badge';


// --- Re-usable Components for settings sections ---

function GeneralSettings() {
  const { generalSettings, setGeneralSettings } = useAppData();
  const { toast } = useToast();

  const handleValueChange = (key: keyof typeof generalSettings, value: any) => {
    setGeneralSettings({ ...generalSettings, [key]: value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleValueChange('logoUrl', reader.result as string);
        toast({
            title: "Settings Saved",
            description: "Your general settings have been successfully updated.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSettingChange = (key: keyof typeof generalSettings, value: any) => {
    handleValueChange(key, value);
    toast({
        title: "Settings Saved",
        description: "Your general settings have been successfully updated.",
    });
  }


  if (!generalSettings) {
    return <div>Loading settings...</div>;
  }

  return (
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
                  {generalSettings.logoUrl ? (
                  <Image src={generalSettings.logoUrl} alt="Restaurant logo" width={96} height={96} className="object-contain w-full h-full" />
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
          <Input id="restaurant-name" placeholder="Your restaurant's name" value={generalSettings.restaurantName} onBlur={(e) => handleSettingChange('restaurantName', e.target.value)} onChange={(e) => handleValueChange('restaurantName', e.target.value)}/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="restaurant-address">Address</Label>
          <Input id="restaurant-address" placeholder="e.g. 123 Main St, Anytown, USA" value={generalSettings.address} onBlur={(e) => handleSettingChange('address', e.target.value)} onChange={(e) => handleValueChange('address', e.target.value)}/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="restaurant-phone">Phone Number</Label>
          <Input id="restaurant-phone" type="tel" placeholder="e.g. (123) 456-7890" value={generalSettings.phone} onBlur={(e) => handleSettingChange('phone', e.target.value)} onChange={(e) => handleValueChange('phone', e.target.value)}/>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="online-ordering" checked={generalSettings.onlineOrdering} onCheckedChange={(checked) => handleSettingChange('onlineOrdering', checked)} />
          <Label htmlFor="online-ordering">Accept Online Orders</Label>
        </div>
      </CardContent>
    </Card>
  );
}

function EmailSettings() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Email Configuration</CardTitle>
          <CardDescription>
            Configure your email provider for sending notifications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                  <Label htmlFor="smtp-host">SMTP Host</Label>
                  <Input id="smtp-host" placeholder="smtp.example.com" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="smtp-port">SMTP Port</Label>
                  <Input id="smtp-port" type="number" placeholder="587" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="smtp-user">SMTP Username</Label>
                  <Input id="smtp-user" placeholder="your-username" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="smtp-pass">SMTP Password</Label>
                  <Input id="smtp-pass" type="password" placeholder="••••••••••" />
              </div>
          </div>
          <Button>Save SMTP Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email Templates</CardTitle>
          <CardDescription>
            Customize the emails sent to your customers. Use variables like {'{customerName}'} and {'{orderId}'}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email-template-confirmation">Order Confirmation Template</Label>
            <Textarea id="email-template-confirmation" placeholder="Hi {customerName}, your order #{orderId} has been confirmed." rows={4} />
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="email-template-pickup">Order Ready for Pickup Template</Label>
            <Textarea id="email-template-pickup" placeholder="Hi {customerName}, your order #{orderId} is ready for pickup!" rows={4} />
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="email-template-delivery">Order Out for Delivery Template</Label>
            <Textarea id="email-template-delivery" placeholder="Great news, {customerName}! Your order #{orderId} is on its way." rows={4} />
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="email-template-delivered">Order Delivered Template</Label>
            <Textarea id="email-template-delivered" placeholder="Hi {customerName}, your order #{orderId} has been delivered. Enjoy!" rows={4} />
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="email-template-cancelled">Order Cancelled Template</Label>
            <Textarea id="email-template-cancelled" placeholder="Hi {customerName}, your order #{orderId} has been cancelled." rows={4} />
          </div>
          <Button>Save Email Templates</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function PrinterSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Printer Settings</CardTitle>
        <CardDescription>
          Manage printers for receipts and kitchen orders.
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
  );
}

function NotificationPreferences() {
  const { toast } = useToast();
  const [prefs, setPrefs] = useState({
    email: {
      newOrder: true,
      orderReady: false,
      lowStock: true,
      paymentConfirmation: true,
    },
    push: {
      newOrder: true,
      orderUpdate: true,
    },
  });

  const handleToggle = (
    type: 'email' | 'push',
    key: keyof typeof prefs.email | keyof typeof prefs.push
  ) => {
    setPrefs((currentPrefs) => ({
      ...currentPrefs,
      [type]: {
        ...currentPrefs[type],
        [key]: !currentPrefs[type][key as keyof typeof currentPrefs[type]],
      },
    }));
  };

  const handleSaveChanges = () => {
    toast({
      title: 'Preferences Saved',
      description: 'Your notification settings have been updated.',
    });
  };

  const NotificationToggle = ({
    id,
    title,
    description,
    type,
    checked,
    onToggle,
  }: {
    id: string;
    title: string;
    description: string;
    type: 'email' | 'push';
    checked: boolean;
    onToggle: () => void;
  }) => (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="space-y-0.5">
        <Label htmlFor={id} className="font-medium">
          {title}
        </Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onToggle} />
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
        <CardDescription>
          Choose which notifications you want to receive and how.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-md font-medium">Email Notifications</h3>
          <NotificationToggle
            id="email-new-order"
            title="New Order"
            description="Receive an email for every new order placed."
            type="email"
            checked={prefs.email.newOrder}
            onToggle={() => handleToggle('email', 'newOrder')}
          />
          <NotificationToggle
            id="email-order-ready"
            title="Order Ready"
            description="Notify when an order is ready for pickup."
            type="email"
            checked={prefs.email.orderReady}
            onToggle={() => handleToggle('email', 'orderReady')}
          />
          <NotificationToggle
            id="email-low-stock"
            title="Low Stock Alert"
            description="Get an alert when inventory stock is running low."
            type="email"
            checked={prefs.email.lowStock}
            onToggle={() => handleToggle('email', 'lowStock')}
          />
          <NotificationToggle
            id="email-payment-confirmation"
            title="Payment Confirmation"
            description="Send a receipt upon successful payment."
            type="email"
            checked={prefs.email.paymentConfirmation}
            onToggle={() => handleToggle('email', 'paymentConfirmation')}
          />
        </div>
        <Separator />
        <div className="space-y-4">
          <h3 className="text-md font-medium">Push Notifications</h3>
          <NotificationToggle
            id="push-new-order"
            title="New Order"
            description="Send a push notification for new orders."
            type="push"
            checked={prefs.push.newOrder}
            onToggle={() => handleToggle('push', 'newOrder')}
          />
          <NotificationToggle
            id="push-order-update"
            title="Order Status Update"
            description="Notify when an order's status changes."
            type="push"
            checked={prefs.push.orderUpdate}
            onToggle={() => handleToggle('push', 'orderUpdate')}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSaveChanges}>Save Preferences</Button>
      </CardFooter>
    </Card>
  );
}

function VoiceSettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const { toast } = useToast();

  const handleSettingChange = useCallback((
    category: 'order' | 'general' | 'voice' | 'language' | 'overdueSeconds' | 'autoPlay' | 'repeatDelay',
    key: string,
    field: 'enabled' | 'message' | 'value',
    value: boolean | string | number
) => {
    if (['voice', 'language', 'overdueSeconds', 'autoPlay', 'repeatDelay'].includes(category)) {
        // @ts-ignore
        setSettings(prev => ({ ...prev, [category]: value }));
        return;
    }

    setSettings(prev => ({
        ...prev,
        [category]: {
            ...prev[category],
            [key]: {
                // @ts-ignore
                ...prev[category][key],
                [field]: value
            }
        }
    }));
  }, []);
  
  useEffect(() => {
    const storedSettings = localStorage.getItem('voiceSettings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
         setSettings(prevSettings => ({
          ...defaultSettings,
          ...parsed,
          order: { ...defaultSettings.order, ...parsed.order },
          general: { ...defaultSettings.general, ...parsed.general },
      }));
      } catch(e) {
        console.error("Failed to parse voice settings, using defaults.", e);
        setSettings(defaultSettings);
      }
    }
  }, []);

  const handleSaveSettingsAndPersist = () => {
    localStorage.setItem('voiceSettings', JSON.stringify(settings));
    toast({
      title: 'Settings Saved!',
      description: 'Your voice notification preferences have been updated.',
    });
  };

  return (
      <Card>
        <CardHeader>
          <CardTitle>KDS & General Voice Alerts</CardTitle>
          <CardDescription>
            Configure when and how voice notifications are announced.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-md font-medium">Playback Settings</h3>
            <div className="rounded-lg border p-4 space-y-4">
               <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-play-voice" className="font-medium">
                    Enable Auto-Play
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically play voice alerts when they appear.
                  </p>
                </div>
                <Switch
                  id="auto-play-voice"
                  checked={settings.autoPlay}
                  onCheckedChange={(value) => handleSettingChange('autoPlay', '', 'value', value)}
                />
              </div>
               <div className="space-y-2">
                    <Label htmlFor="repeat-delay">Repeat Delay (seconds)</Label>
                    <Input
                        id="repeat-delay"
                        type="number"
                        value={settings.repeatDelay}
                        onChange={(e) => handleSettingChange('repeatDelay', '', 'value', parseInt(e.target.value, 10) || 0)}
                        className="max-w-xs"
                    />
                    <p className="text-sm text-muted-foreground">
                        Time in seconds to wait before repeating the voice alert. 0 for no repeat.
                    </p>
                </div>
            </div>
          </div>
          <Separator />
          <div className="space-y-4">
            <h3 className="text-md font-medium">Order Alerts</h3>
            <div className="rounded-lg border p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="new-order-voice" className="font-medium">
                    Announce New Orders
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Play a voice alert when a new order arrives on the KDS.
                  </p>
                </div>
                <Switch 
                  id="new-order-voice" 
                  checked={settings.order.newOrder.enabled}
                  onCheckedChange={(value) => handleSettingChange('order', 'newOrder', 'enabled', value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor="new-order-message">New Order Message</Label>
                <Input id="new-order-message" value={settings.order.newOrder.message} onChange={(e) => handleSettingChange('order', 'newOrder', 'message', e.target.value)} />
              </div>
            </div>
             <div className="rounded-lg border p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="overdue-order-voice" className="font-medium">
                    Announce Overdue Orders
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Play a voice alert when an order exceeds the time limit.
                  </p>
                </div>
                <Switch
                  id="overdue-order-voice"
                  checked={settings.order.overdueOrder.enabled}
                  onCheckedChange={(value) => handleSettingChange('order', 'overdueOrder', 'enabled', value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor="overdue-order-message">Overdue Order Message</Label>
                <Input id="overdue-order-message" value={settings.order.overdueOrder.message} onChange={(e) => handleSettingChange('order', 'overdueOrder', 'message', e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="overdue-time">Overdue Time (seconds)</Label>
              <Input
                id="overdue-time"
                type="number"
                value={settings.overdueSeconds}
                onChange={(e) => handleSettingChange('overdueSeconds', '', 'value', parseInt(e.target.value, 10) || 1)}
                placeholder="e.g., 60"
                className="max-w-xs"
              />
               <p className="text-sm text-muted-foreground">
                Set how long before an order is considered overdue.
              </p>
            </div>
          </div>
          <Separator />
          <div className="space-y-4">
            <h3 className="text-md font-medium">General Alerts</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {generalAlerts.map(alert => (
                    <div key={alert.id} className="rounded-lg border p-4 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className='space-y-0.5'>
                                <Label htmlFor={alert.id} className="font-medium">{alert.label}</Label>
                            </div>
                            <Switch
                                id={alert.id}
                                checked={settings.general[alert.id]?.enabled || false}
                                onCheckedChange={(value) => handleSettingChange('general', alert.id, 'enabled', value)}
                            />
                        </div>
                        <div className='space-y-2'>
                            <Label htmlFor={`${alert.id}-message`}>{alert.label} Message</Label>
                            <Input id={`${alert.id}-message`} value={settings.general[alert.id]?.message || ''} onChange={(e) => handleSettingChange('general', alert.id, 'message', e.target.value)} />
                        </div>
                    </div>
                ))}
            </div>
          </div>
          <Separator />
          <div className="space-y-4">
            <h3 className="text-md font-medium">Voice & Language</h3>
             <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="voice-select">Voice</Label>
                    <Select value={settings.voice} onValueChange={(value) => handleSettingChange('voice', '', 'value', value)}>
                        <SelectTrigger id="voice-select">
                            <SelectValue placeholder="Select a voice" />
                        </SelectTrigger>
                        <SelectContent>
                            {voices.map(voice => (
                                <SelectItem key={voice.value} value={voice.value}>
                                    {voice.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="language-select">Language</Label>
                    <Select value={settings.language} onValueChange={(value) => handleSettingChange('language', '', 'value', value)}>
                        <SelectTrigger id="language-select">
                            <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="en-US">English (US)</SelectItem>
                            <SelectItem value="ur-PK">Urdu (Pakistan)</SelectItem>
                            <SelectItem value="hi-IN">Hindi (India)</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </div>
          </div>
          <Button onClick={handleSaveSettingsAndPersist}>Save Voice Settings</Button>
        </CardContent>
      </Card>
  );
}

function OrderTypesSettings() {
    const { toast } = useToast();
    const [orderTypes, setOrderTypes] = useState([
        { id: '1', name: 'Dine-In', description: 'For customers dining in the restaurant.', enabled: true },
        { id: '2', name: 'Takeaway', description: 'For customers picking up their orders.', enabled: true },
        { id: '3', name: 'Delivery', description: 'For orders delivered to the customer.', enabled: true },
    ]);

    const handleToggle = (id: string) => {
        setOrderTypes(currentTypes =>
            currentTypes.map(type =>
                type.id === id ? { ...type, enabled: !type.enabled } : type
            )
        );
    };

    const handleSaveChanges = () => {
        // In a real app, you would save this to a backend.
        // For now, we'll just show a toast notification.
        toast({
            title: "Order Types Saved",
            description: "Your order type settings have been updated.",
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Order Types</CardTitle>
                <CardDescription>
                    Define the types of orders your restaurant handles.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orderTypes.map(type => (
                            <TableRow key={type.id}>
                                <TableCell className="font-medium">{type.name}</TableCell>
                                <TableCell className="text-muted-foreground">{type.description}</TableCell>
                                <TableCell className="text-right">
                                    <Switch
                                        checked={type.enabled}
                                        onCheckedChange={() => handleToggle(type.id)}
                                        aria-label={`Toggle ${type.name}`}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSaveChanges}>Save Changes</Button>
            </CardFooter>
        </Card>
    );
}

const invoiceItemSchema = z.object({
  description: z.string().min(1, 'Description is required.'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1.'),
  price: z.coerce.number().min(0, 'Price must be non-negative.'),
});

const formSchema = z.object({
  billTo: z.string().min(1, 'Customer name is required.'),
  billFrom: z.string().min(1, 'Your name/company is required.'),
  invoiceNumber: z.string().min(1, 'Invoice number is required.'),
  date: z.date(),
  dueDate: z.date(),
  items: z.array(invoiceItemSchema).min(1, 'At least one item is required.'),
  notes: z.string().optional(),
});

type InvoiceFormValues = z.infer<typeof formSchema>;

function InvoiceSettings() {
    const { toast } = useToast();
    const { customers } = useAppData();

    const form = useForm<InvoiceFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            billTo: '',
            billFrom: 'FastFood Admin',
            invoiceNumber: `INV-${Date.now()}`,
            date: new Date(),
            dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
            items: [{ description: '', quantity: 1, price: 0 }],
            notes: '',
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'items',
    });

    const watchedItems = form.watch('items');
    const subtotal = watchedItems.reduce((acc, item) => acc + (item.quantity * item.price || 0), 0);
    const taxRate = 0.10; // 10%
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    function onSubmit(data: InvoiceFormValues) {
        console.log(data);
        toast({
            title: 'Invoice Created',
            description: `Invoice #${data.invoiceNumber} has been successfully saved.`,
        });
    }
    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Invoice Configuration</CardTitle>
                    <CardDescription>
                        Customize your invoice details and appearance.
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
                        <p className='text-sm text-muted-foreground'>Upload a logo for your invoices (PNG, JPG).</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="invoice-footer">Invoice Footer Text</Label>
                        <Textarea id="invoice-footer" placeholder="e.g., Thank you for your business!" rows={3} />
                    </div>
                    <Button>Save Invoice Settings</Button>
                </CardContent>
            </Card>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Create New Invoice</CardTitle>
                            <CardDescription>
                                Fill out the details to create a new invoice.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <FormField
                                control={form.control}
                                name="billTo"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Bill To</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a customer" />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                        {customers.map((customer) => (
                                            <SelectItem key={customer.id} value={customer.name}>
                                            {customer.name}
                                            </SelectItem>
                                        ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            <FormField
                                control={form.control}
                                name="billFrom"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Bill From</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Your Company Name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            <FormField
                                control={form.control}
                                name="invoiceNumber"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Invoice Number</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                    <FormLabel>Date</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "pl-3 text-left font-normal",
                                                !field.value && "text-muted-foreground"
                                            )}
                                            >
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            initialFocus
                                        />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            <FormField
                                control={form.control}
                                name="dueDate"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                    <FormLabel>Due Date</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "pl-3 text-left font-normal",
                                                !field.value && "text-muted-foreground"
                                            )}
                                            >
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            initialFocus
                                        />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Items</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-1/2">Description</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {fields.map((field, index) => {
                                const item = watchedItems[index];
                                const amount = (item?.quantity || 0) * (item?.price || 0);
                                return (
                                    <TableRow key={field.id}>
                                        <TableCell>
                                            <FormField
                                                control={form.control}
                                                name={`items.${index}.description`}
                                                render={({ field }) => (
                                                    <Input placeholder="Item Description" {...field} />
                                                )}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <FormField
                                                control={form.control}
                                                name={`items.${index}.quantity`}
                                                render={({ field }) => (
                                                    <Input type="number" placeholder="1" {...field} />
                                                )}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <FormField
                                                control={form.control}
                                                name={`items.${index}.price`}
                                                render={({ field }) => (
                                                    <Input type="number" placeholder="0.00" {...field} />
                                                )}
                                            />
                                        </TableCell>
                                        <TableCell className="font-medium">${amount.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="icon"
                                                onClick={() => remove(index)}
                                                disabled={fields.length <= 1}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                                })}
                            </TableBody>
                            </Table>
                            <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="mt-4"
                            onClick={() => append({ description: '', quantity: 1, price: 0 })}
                            >
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Item
                            </Button>
                        </CardContent>
                        <CardFooter className="flex flex-col items-end space-y-2">
                            <div className="flex justify-between w-full max-w-xs">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between w-full max-w-xs">
                                <span className="text-muted-foreground">Tax ({(taxRate * 100).toFixed(0)}%)</span>
                                <span className="font-medium">${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between w-full max-w-xs text-lg font-bold">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </CardFooter>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <FormField
                            control={form.control}
                            name="notes"
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Textarea placeholder="Add any additional notes here..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-2">
                    <Button type="submit">Save Invoice</Button>
                    <Button type="button" variant="outline">Print</Button>
                    <Button type="button" variant="outline">Send Invoice</Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}

function KdsSettings() {
    const { kitchens, setKitchens } = useAppData();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingKitchen, setEditingKitchen] = useState<Kitchen | null>(null);
    const [kitchenName, setKitchenName] = useState('');
    const [kitchenDescription, setKitchenDescription] = useState('');

    const handleSaveKitchen = () => {
        if (kitchenName.trim()) {
        if (editingKitchen) {
            setKitchens(
            kitchens.map((k) =>
                k.id === editingKitchen.id
                ? { ...k, name: kitchenName, description: kitchenDescription }
                : k
            )
            );
        } else {
            const newKitchen: Kitchen = {
            id: `k-${Date.now()}`,
            name: kitchenName,
            description: kitchenDescription,
            };
            setKitchens([...kitchens, newKitchen]);
        }
        closeDialog();
        }
    };

    const handleDeleteKitchen = (kitchenId: string) => {
        setKitchens(kitchens.filter((k) => k.id !== kitchenId));
    };

    const openAddDialog = () => {
        setEditingKitchen(null);
        setKitchenName('');
        setKitchenDescription('');
        setIsDialogOpen(true);
    };

    const openEditDialog = (kitchen: Kitchen) => {
        setEditingKitchen(kitchen);
        setKitchenName(kitchen.name);
        setKitchenDescription(kitchen.description);
        setIsDialogOpen(true);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
        setEditingKitchen(null);
        setKitchenName('');
        setKitchenDescription('');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Kitchen Stations</CardTitle>
                <CardDescription>
                    A list of all kitchen display stations in your restaurant.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-end mb-4">
                    <Button onClick={openAddDialog}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Kitchen
                    </Button>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Kitchen Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {kitchens.map(kitchen => (
                            <TableRow key={kitchen.id}>
                                <TableCell className="font-medium">{kitchen.name}</TableCell>
                                <TableCell>{kitchen.description}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                aria-haspopup="true"
                                                size="icon"
                                                variant="ghost"
                                            >
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem onClick={() => openEditDialog(kitchen)}>Edit</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteKitchen(kitchen.id)}>Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{editingKitchen ? 'Edit Kitchen' : 'Add New Kitchen'}</DialogTitle>
                        <DialogDescription>
                            {editingKitchen ? 'Change the details for this kitchen station.' : 'Create a new kitchen station for your restaurant.'}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="kitchen-name" className="text-right">Name</Label>
                            <Input
                                id="kitchen-name"
                                value={kitchenName}
                                onChange={(e) => setKitchenName(e.target.value)}
                                className="col-span-3"
                                placeholder="e.g., Main Kitchen"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="kitchen-desc" className="text-right">Description</Label>
                            <Input
                                id="kitchen-desc"
                                value={kitchenDescription}
                                onChange={(e) => setKitchenDescription(e.target.value)}
                                className="col-span-3"
                                placeholder="A short description of the station's purpose."
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSaveKitchen}>
                            {editingKitchen ? 'Save Changes' : 'Create Kitchen'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </Card>
    );
}

function PaymentGatewaySettings() {
    return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Connect Stripe</CardTitle>
                    <CardDescription>
                    Integrate with Stripe to accept online credit card payments.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                    <Label htmlFor="stripe-pk">Stripe Publishable Key</Label>
                    <Input id="stripe-pk" placeholder="pk_test_..." />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="stripe-sk">Stripe Secret Key</Label>
                    <Input id="stripe-sk" type="password" placeholder="sk_test_••••••••••" />
                    </div>
                    <div className="flex items-center space-x-2">
                    <Switch id="enable-stripe" defaultChecked />
                    <Label htmlFor="enable-stripe">Enable Stripe Payments</Label>
                    </div>
                    <Button>Save Stripe Settings</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Connect JazzCash</CardTitle>
                    <CardDescription>
                    Integrate with JazzCash for mobile wallet payments.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                    <Label htmlFor="jazzcash-merchant-id">Merchant ID</Label>
                    <Input id="jazzcash-merchant-id" placeholder="Your JazzCash Merchant ID" />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="jazzcash-password">Password</Label>
                    <Input id="jazzcash-password" type="password" placeholder="Your JazzCash Password" />
                    </div>
                    <div className="flex items-center space-x-2">
                    <Switch id="enable-jazzcash" />
                    <Label htmlFor="enable-jazzcash">Enable JazzCash Payments</Label>
                    </div>
                    <Button>Save JazzCash Settings</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Connect Easypaisa</CardTitle>
                    <CardDescription>
                        Integrate with Easypaisa for mobile wallet payments.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="easypaisa-store-id">Store ID</Label>
                        <Input id="easypaisa-store-id" placeholder="Your Easypaisa Store ID" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="easypaisa-hash-key">Hash Key</Label>
                        <Input id="easypaisa-hash-key" type="password" placeholder="Your Easypaisa Hash Key" />
                    </div>
                    <div className="flex items-center space-x-2">
                        <Switch id="enable-easypaisa" />
                        <Label htmlFor="enable-easypaisa">Enable Easypaisa Payments</Label>
                    </div>
                    <Button>Save Easypaisa Settings</Button>
                </CardContent>
            </Card>
        </div>
    );
}

function SecuritySettings() {
    return (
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
                <Label htmlFor="2fa" className="font-medium">Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">Require a second auth step for all staff.</p>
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
    );
}


function WalletSettings() {
  const { transactions, setTransactions } = useAppData();
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<{ amount: number }>({
    resolver: zodResolver(z.object({ amount: z.coerce.number().positive('Amount must be positive.') })),
    defaultValues: { amount: 0 },
  });

  const currentBalance = transactions
    .filter(t => t.status === 'Completed')
    .reduce((acc, t) => acc + t.amount, 0);
    
  const handleTransaction: SubmitHandler<{ amount: number }, 'deposit' | 'withdrawal'> = (data, type) => {
    const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: type!,
        amount: type === 'deposit' ? data.amount : -data.amount,
        date: new Date(),
        status: 'Completed',
    };

    setTransactions(prev => [newTransaction, ...prev]);
    toast({
        title: 'Transaction Successful',
        description: `Successfully ${type === 'deposit' ? 'added' : 'withdrew'} $${data.amount.toFixed(2)}.`,
    });

    form.reset();
    if (type === 'deposit') setIsDepositOpen(false);
    else setIsWithdrawOpen(false);
  };

  return (
    <div className="grid gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Wallet Management</CardTitle>
                <CardDescription>Manage your funds and view transaction history.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${currentBalance.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">Available for immediate use.</p>
                    </CardContent>
                </Card>
                <div className="flex gap-2">
                    <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
                        <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Funds
                        </Button>
                        </DialogTrigger>
                        <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Funds</DialogTitle>
                            <DialogDescription>
                            Enter the amount you want to deposit into your wallet.
                            </DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit((data) => handleTransaction(data, 'deposit'))} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Amount</FormLabel>
                                    <FormControl>
                                    <Input type="number" placeholder="0.00" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit">Deposit</Button>
                            </DialogFooter>
                            </form>
                        </Form>
                        </DialogContent>
                    </Dialog>

                    <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
                        <DialogTrigger asChild>
                        <Button variant="outline">
                            <MinusCircle className="mr-2 h-4 w-4" />
                            Withdraw
                        </Button>
                        </DialogTrigger>
                        <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Withdraw Funds</DialogTitle>
                            <DialogDescription>
                            Enter the amount you want to withdraw from your wallet.
                            </DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit((data) => handleTransaction(data, 'withdrawal'))} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Amount</FormLabel>
                                    <FormControl>
                                    <Input type="number" placeholder="0.00" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit">Withdraw</Button>
                            </DialogFooter>
                            </form>
                        </Form>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>A log of your recent wallet activity.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                        <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                            {transaction.type === 'deposit' && <ArrowDownLeft className="h-4 w-4 text-green-500" />}
                            {(transaction.type === 'payment' || transaction.type === 'withdrawal') && <ArrowUpRight className="h-4 w-4 text-red-500" />}
                            <span className="capitalize">{transaction.type}</span>
                        </div>
                        </TableCell>
                        <TableCell className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                        </TableCell>
                        <TableCell><OrderDate date={transaction.date} options={{ year: 'numeric', month: 'long', day: 'numeric' }} /></TableCell>
                        <TableCell>
                        <Badge
                            variant={
                            transaction.status === 'Completed'
                                ? 'default'
                                : transaction.status === 'Pending'
                                ? 'secondary'
                                : 'destructive'
                            }
                        >
                            {transaction.status}
                        </Badge>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}


const settingsModules = [
  { key: 'general', label: 'General', component: GeneralSettings, icon: Settings },
  { key: 'email', label: 'Email', component: EmailSettings, icon: Mail },
  { key: 'printers', label: 'Printers', component: PrinterSettings, icon: Printer },
  { key: 'notifications', label: 'Notifications', component: NotificationPreferences, icon: Bell },
  { key: 'voice', label: 'Voice', component: VoiceSettings, icon: Speaker },
  { key: 'order-types', label: 'Order Types', component: OrderTypesSettings, icon: ListOrdered },
  { key: 'invoice', label: 'Invoice', component: InvoiceSettings, icon: FileText },
  { key: 'payment-gateways', label: 'Payment Gateways', component: PaymentGatewaySettings, icon: CreditCard },
  { key: 'wallet', label: 'Wallet', component: WalletSettings, icon: Wallet },
  { key: 'security', label: 'Security', component: SecuritySettings, icon: Lock },
  { key: 'kds', label: 'KDS', component: KdsSettings, icon: CookingPot },
];


export default function UnifiedSettingsPage() {
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const ActiveComponent = settingsModules.find(m => m.key === activeTab)?.component;

  if (!isClient) {
    return null;
  }

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your restaurant application settings."
      />
      <div className="space-y-8">
        <Card>
            <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                    {settingsModules.map(module => (
                        <Button
                            key={module.key}
                            variant={activeTab === module.key ? 'default' : 'outline'}
                            onClick={() => setActiveTab(module.key)}
                            className="flex-grow sm:flex-grow-0"
                        >
                            <module.icon className="mr-2 h-4 w-4" />
                            {module.label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
        
        <div className="mt-8">
            {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </>
  );
}

    