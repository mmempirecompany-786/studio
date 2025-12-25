'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import type { Order, MenuItem } from '@/types';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { menuItems } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';

type KitchenStation = {
  id: string;
  name: string;
  assignedCategories: (MenuItem['category'])[];
};

export type KdsSettings = {
  displayStatuses: Order['status'][];
  kitchenStations: KitchenStation[];
};

const allOrderStatuses: Order['status'][] = ['New', 'In Progress', 'Ready', 'In Service', 'Delivered', 'Cancelled'];
const allMenuCategories = Array.from(new Set(menuItems.map(item => item.category)));

export const defaultKdsSettings: KdsSettings = {
  displayStatuses: ['New', 'In Progress', 'Ready'],
  kitchenStations: [
    { id: 'station-1', name: 'Main Kitchen', assignedCategories: ['Burgers', 'Pizza', 'Sandwich'] },
    { id: 'station-2', name: 'Fryer', assignedCategories: ['Sides', 'Fries'] },
    { id: 'station-3', name: 'Drinks & Desserts', assignedCategories: ['Drinks', 'Shakes', 'Desserts', 'Milk Shake'] },
    { id: 'station-4', name: 'Wraps & Deals', assignedCategories: ['Wraps', 'Deals'] },
  ],
};

export default function KdsSettingsPage() {
  const [settings, setSettings] = useState<KdsSettings>(defaultKdsSettings);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStation, setEditingStation] = useState<KitchenStation | null>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    const storedSettings = localStorage.getItem('kdsSettings');
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));
    }
  }, []);

  const handleSaveSettings = () => {
    localStorage.setItem('kdsSettings', JSON.stringify(settings));
    toast({
      title: 'Settings Saved!',
      description: 'Your KDS settings have been updated.',
    });
  };

  const handleStatusChange = (status: Order['status'], checked: boolean) => {
    setSettings(prev => {
      const newStatuses = checked
        ? [...prev.displayStatuses, status]
        : prev.displayStatuses.filter(s => s !== status);
      return { ...prev, displayStatuses: newStatuses };
    });
  };

  const handleAddStation = () => {
    setEditingStation({ id: `station-${Date.now()}`, name: '', assignedCategories: [] });
    setIsDialogOpen(true);
  };

  const handleEditStation = (station: KitchenStation) => {
    setEditingStation(station);
    setIsDialogOpen(true);
  };

  const handleDeleteStation = (stationId: string) => {
    setSettings(prev => ({
        ...prev,
        kitchenStations: prev.kitchenStations.filter(s => s.id !== stationId)
    }));
  };

  const handleSaveStation = () => {
    if (editingStation) {
      setSettings(prev => {
        const existing = prev.kitchenStations.find(s => s.id === editingStation.id);
        if (existing) {
          return {
            ...prev,
            kitchenStations: prev.kitchenStations.map(s => s.id === editingStation.id ? editingStation : s)
          }
        } else {
          return {
            ...prev,
            kitchenStations: [...prev.kitchenStations, editingStation]
          }
        }
      });
      closeDialog();
    }
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingStation(null);
  }

  const handleStationCategoryChange = (categoryId: MenuItem['category'], checked: boolean) => {
    if (editingStation) {
      const newCategories = checked
        ? [...editingStation.assignedCategories, categoryId]
        : editingStation.assignedCategories.filter(c => c !== categoryId);
      setEditingStation({ ...editingStation, assignedCategories: newCategories });
    }
  };


  return (
    <>
      <PageHeader
        title="KDS Settings"
        description="Manage your Kitchen Display System settings."
        backHref="/settings"
      />
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Displayed Order Statuses</CardTitle>
            <CardDescription>
              Choose which order statuses are shown on the KDS.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {allOrderStatuses.map(status => (
              <div key={status} className="flex items-center space-x-2">
                <Checkbox
                  id={`status-${status}`}
                  checked={settings.displayStatuses.includes(status)}
                  onCheckedChange={(checked) => handleStatusChange(status, !!checked)}
                />
                <Label htmlFor={`status-${status}`}>{status}</Label>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <div>
                        <CardTitle>Kitchen Stations</CardTitle>
                        <CardDescription>
                        Define stations and route menu items to them.
                        </CardDescription>
                    </div>
                    <Button onClick={handleAddStation}><PlusCircle className="mr-2 h-4 w-4" /> Add Station</Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {settings.kitchenStations.map(station => (
                    <div key={station.id} className="rounded-lg border p-4 flex items-center justify-between">
                        <div>
                            <p className="font-medium">{station.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {station.assignedCategories.join(', ') || 'No categories assigned'}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleEditStation(station)}>Edit</Button>
                            <Button variant="destructive" size="icon" onClick={() => handleDeleteStation(station.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
        
        <Button onClick={handleSaveSettings}>Save KDS Settings</Button>
      </div>

       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingStation?.id.startsWith('station-') ? 'Add New Station' : 'Edit Station'}</DialogTitle>
            <DialogDescription>
              Configure the station name and assigned menu categories.
            </DialogDescription>
          </DialogHeader>
          {editingStation && (
            <div className="space-y-4">
                <div>
                    <Label htmlFor="station-name">Station Name</Label>
                    <Input 
                        id="station-name"
                        value={editingStation.name}
                        onChange={(e) => setEditingStation({...editingStation, name: e.target.value})}
                        placeholder="e.g., Grill Station"
                    />
                </div>
                <div>
                    <Label>Assigned Categories</Label>
                    <div className="grid grid-cols-2 gap-2 rounded-lg border p-4 max-h-64 overflow-y-auto mt-2">
                        {allMenuCategories.map(category => (
                            <div key={category} className="flex items-center space-x-2">
                                <Checkbox
                                    id={`category-${category}`}
                                    checked={editingStation.assignedCategories.includes(category)}
                                    onCheckedChange={(checked) => handleStationCategoryChange(category, !!checked)}
                                />
                                <Label htmlFor={`category-${category}`} className="font-normal">{category}</Label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          )}
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="outline" onClick={closeDialog}>Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={handleSaveStation}>Save Station</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
