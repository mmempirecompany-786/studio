
'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Icons } from "@/components/icons";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
            <Icons.logo className="mx-auto h-8 w-8 mb-2" />
          <CardTitle className="text-2xl font-bold">Welcome to FastFood Admin</CardTitle>
          <CardDescription>
            Please select your login type.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button asChild size="lg">
            <Link href="/login/admin">Admin Login</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login/staff">Staff Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
