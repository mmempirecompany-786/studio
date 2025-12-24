'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AttendancePage() {
  return (
    <>
      <PageHeader
        title="Attendance"
        description="Track employee attendance."
      />
      <Card>
        <CardHeader>
          <CardTitle>Employee Attendance</CardTitle>
          <CardDescription>
            A record of employee clock-in and clock-out times.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Attendance tracking coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
