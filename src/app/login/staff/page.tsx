
'use client';

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Icons } from "@/components/icons";

export default function StaffLoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
        <Card className="mx-auto max-w-sm">
        <CardHeader className="text-center">
            <Icons.logo className="mx-auto h-8 w-8 mb-2" />
            <CardTitle className="text-2xl">Staff Login</CardTitle>
            <CardDescription>
                Enter your employee ID and password to clock in
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="employee-id">Employee ID</Label>
                <Input
                id="employee-id"
                placeholder="EMP-001"
                required
                />
            </div>
            <div className="grid gap-2">
                <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
                Login
            </Button>
            </div>
        </CardContent>
        </Card>
    </div>
  )
}
