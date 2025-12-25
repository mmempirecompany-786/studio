
'use client';

import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { useAppData } from '@/lib/app-data';
import Image from 'next/image';
import Link from 'next/link';

export default function MenuDealsPage() {
  const { menuItems } = useAppData();
  const deals = menuItems.filter(item => item.category === 'Deals');

  return (
    <>
      <PageHeader
        title="Deals"
        description="Create and manage special deals."
      >
        <Button asChild>
            <Link href="/menu/add-item?category=Deals">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Deal
            </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Special Deals</CardTitle>
          <CardDescription>
            A list of all current deals and promotions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {deals.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {deals.map(deal => (
                <Card key={deal.id} className="overflow-hidden group">
                   <div className="relative">
                        <Image
                            src={deal.imageUrl}
                            alt={deal.name}
                            width={300}
                            height={200}
                            className="w-full object-cover aspect-[4/3]"
                            data-ai-hint={deal.imageHint}
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />
                   </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-base truncate">{deal.name}</CardTitle>
                  </CardHeader>
                  <CardFooter className="p-4 pt-0">
                    <p className="font-semibold text-lg">
                        {deal.variations && deal.variations.length > 0
                          ? `From $${Math.min(...deal.variations.map(v => v.price)).toFixed(2)}`
                          : `$${deal.price.toFixed(2)}`
                        }
                    </p>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
             <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">
                    No deals have been created yet.
                </p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
