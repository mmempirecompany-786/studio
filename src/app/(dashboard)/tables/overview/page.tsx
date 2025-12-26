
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

export default function TablesOverviewPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
            <Icons.logo className="mx-auto h-8 w-8 mb-2" />
          <CardTitle className="text-2xl font-bold">FastFood Admin</CardTitle>
          <CardDescription>
            Tables Overview
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p>This is the tables overview page.</p>
        </CardContent>
      </Card>
    </div>
  );
}
