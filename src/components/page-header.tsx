import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  backHref?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, backHref, children, className, ...props }: PageHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4 py-4 md:py-8", className)} {...props}>
      <div className="flex items-center gap-4">
        {backHref && (
            <Button asChild variant="outline" size="icon" className="h-7 w-7">
                <Link href={backHref}>
                    <ChevronLeft className="h-4 w-4" />
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
        )}
        <div className="grid gap-1">
          <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
            {title}
          </h1>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      {children && <div>{children}</div>}
    </div>
  );
}
