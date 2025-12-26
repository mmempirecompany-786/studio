

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { MapPin, LocateFixed, Loader2, ServerCrash, Pizza, Beef, Cookie, CupSoda, IceCream, Sandwich, LucideIcon, ShoppingBag, Paperclip, GlassWater, CakeSlice, Donut } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useAppData } from '@/lib/app-data';

const categoryIcons: Record<string, { icon: LucideIcon; color: string }> = {
  Deals: { icon: ShoppingBag, color: 'text-red-500' },
  Pizza: { icon: Pizza, color: 'text-orange-500' },
  Wraps: { icon: Paperclip, color: 'text-amber-500' },
  Sandwich: { icon: Sandwich, color: 'text-lime-500' },
  Fries: { icon: Cookie, color: 'text-green-500' },
  Desserts: { icon: CakeSlice, color: 'text-teal-500' },
  'Milk Shake': { icon: GlassWater, color: 'text-cyan-500' },
  Burgers: { icon: Beef, color: 'text-sky-500' },
  Sides: { icon: Donut, color: 'text-indigo-500' },
  Drinks: { icon: CupSoda, color: 'text-purple-500' },
  Shakes: { icon: IceCream, color: 'text-fuchsia-500' },
  Shawarma: { icon: Pizza, color: 'text-orange-500' },
  Paratha: { icon: Donut, color: 'text-indigo-500' },
  Soups: { icon: CupSoda, color: 'text-purple-500' },
  'Fried Chicken': { icon: Beef, color: 'text-sky-500' },
  Platters: { icon: Sandwich, color: 'text-lime-500' },
  Pasta: { icon: Cookie, color: 'text-green-500' },
};

export default function LandingPage() {
  const { menuItems } = useAppData();
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();

  const uniqueCategories = [
    ...new Set(menuItems.map((item) => item.category)),
  ];

  const handleLocationDetection = () => {
    setIsLocating(true);
    setLocation(null);
    setLocationError(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setIsLocating(false);
          toast({
            title: "Location Found!",
            description: "Your location has been successfully detected.",
          });
        },
        (error) => {
          setLocationError(error.message);
          setIsLocating(false);
          toast({
            variant: "destructive",
            title: "Location Access Denied",
            description: "Please enable location services in your browser to use this feature.",
          });
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
      setIsLocating(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Landing Page"
        description="Manage your landing page content and features."
      />
      <div className="grid grid-cols-1 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Browse by Category</CardTitle>
            <CardDescription>Explore our delicious menu categories.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 text-center">
            {uniqueCategories.map(category => {
              const Icon = categoryIcons[category as keyof typeof categoryIcons]?.icon || ServerCrash;
              const color = categoryIcons[category as keyof typeof categoryIcons]?.color || 'text-muted-foreground';
              return (
                <div key={category} className="flex flex-col items-center gap-2">
                    <Avatar className="h-20 w-20 border-2 border-muted-foreground/20 hover:border-primary transition-colors cursor-pointer">
                        <AvatarFallback className="bg-muted">
                            <Icon className={cn("h-10 w-10", color)} />
                        </AvatarFallback>
                    </Avatar>
                  <span className="text-sm font-medium">{category}</span>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Our Menu</CardTitle>
                <CardDescription>Our most popular and recommended dishes.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {menuItems.map(item => (
                    <Card key={item.id} className="group overflow-hidden">
                        <div className="relative">
                            <Image
                                src={item.imageUrl}
                                alt={item.name}
                                width={200}
                                height={200}
                                className="w-full object-cover aspect-square"
                                data-ai-hint={item.imageHint}
                            />
                             <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />
                        </div>
                        <div className="p-3 text-center">
                            <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                            <p className="text-xs text-muted-foreground">
                                {item.variations && item.variations.length > 0 
                                 ? `From $${item.variations[0].price.toFixed(2)}`
                                 : `$${item.price.toFixed(2)}`}
                            </p>
                        </div>
                    </Card>
                ))}
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Location Services</CardTitle>
            <CardDescription>
              Find your location automatically for a better delivery experience.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-12">
              <div className="flex flex-col items-center gap-4">
                <LocateFixed className="h-12 w-12 text-primary" />
                <p className="text-muted-foreground">
                  Click the button to detect your current location.
                </p>
                <Button onClick={handleLocationDetection} disabled={isLocating}>
                  {isLocating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <MapPin className="mr-2 h-4 w-4" />
                  )}
                  {isLocating ? 'Detecting...' : 'Detect My Location'}
                </Button>
              </div>
            </div>
            {location && (
              <div className="text-sm text-green-600 font-medium">
                Location Detected: Latitude {location.latitude.toFixed(4)}, Longitude {location.longitude.toFixed(4)}
              </div>
            )}
            {locationError && (
              <div className="text-sm text-destructive font-medium">
                Error: {locationError}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
