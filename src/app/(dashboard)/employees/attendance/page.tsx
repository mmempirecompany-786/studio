'use client';

import { useEffect, useRef, useState } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Camera } from 'lucide-react';
import { employees } from '@/lib/data';

type AttendanceRecord = {
  employeeName: string;
  time: Date;
  status: 'Clocked In' | 'Clocked Out';
};

export default function AttendancePage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const [attendanceLog, setAttendanceLog] = useState<AttendanceRecord[]>([
    { employeeName: 'Alice Johnson', time: new Date(Date.now() - 3 * 60 * 60 * 1000), status: 'Clocked In' },
    { employeeName: 'Bob Williams', time: new Date(Date.now() - 2 * 60 * 60 * 1000), status: 'Clocked In' },
  ]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const handleClockIn = () => {
    // In a real app, you'd capture a frame, send to a verification service, and then record the time.
    const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
    const newRecord: AttendanceRecord = {
        employeeName: randomEmployee.name,
        time: new Date(),
        status: 'Clocked In',
    };
    setAttendanceLog([newRecord, ...attendanceLog]);
    toast({
      title: 'Clocked In',
      description: `${newRecord.employeeName} has successfully clocked in at ${newRecord.time.toLocaleTimeString()}`,
    });
  };

  const handleClockOut = () => {
    // In a real app, you'd capture a frame, send to a verification service, and then record the time.
    const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
    const newRecord: AttendanceRecord = {
        employeeName: randomEmployee.name,
        time: new Date(),
        status: 'Clocked Out',
    };
    setAttendanceLog([newRecord, ...attendanceLog]);
    toast({
      title: 'Clocked Out',
      description: `${newRecord.employeeName} has successfully clocked out at ${newRecord.time.toLocaleTimeString()}`,
    });
  };

  return (
    <>
      <PageHeader
        title="Biometric Attendance"
        description="Clock in and out using facial recognition."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Live Verification</CardTitle>
            <CardDescription>
              Position your face within the frame to clock in or out.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
              <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
              {hasCameraPermission === false && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
                    <Camera className="h-16 w-16 text-muted-foreground" />
                    <p className="mt-2 text-muted-foreground">Camera is not available</p>
                 </div>
              )}
            </div>

            {hasCameraPermission === false && (
                <Alert variant="destructive">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access in your browser settings to use this feature.
                    </AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-2 gap-4">
              <Button onClick={handleClockIn} disabled={!hasCameraPermission}>Clock In</Button>
              <Button onClick={handleClockOut} disabled={!hasCameraPermission} variant="outline">Clock Out</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Log</CardTitle>
            <CardDescription>
              A real-time log of employee attendance for today.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceLog.map((record, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{record.employeeName}</TableCell>
                    <TableCell>{record.time.toLocaleTimeString()}</TableCell>
                    <TableCell>
                      <Badge variant={record.status === 'Clocked In' ? 'default' : 'secondary'}>
                        {record.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}