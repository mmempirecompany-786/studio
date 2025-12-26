
'use client';

import { usePathname } from 'next/navigation';
import { AppDataProvider } from "@/lib/app-data-provider";
import { Toaster } from "@/components/ui/toaster";
import DashboardLayout from './(dashboard)/layout';
import "./globals.css";

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-background">{children}</div>
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/login');

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <title>FastFood Admin</title>
      </head>
      <body className="font-body antialiased">
        <AppDataProvider>
          {isAuthPage ? (
            <AuthLayout>{children}</AuthLayout>
          ) : (
            <DashboardLayout>{children}</DashboardLayout>
          )}
          <Toaster />
        </AppDataProvider>
      </body>
    </html>
  );
}
