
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
import { Camera, Fingerprint } from 'lucide-react';
import { useAppData } from '@/lib/app-data';
import type { AttendanceRecord } from '@/types';

export default function AttendancePage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();
  const { employees } = useAppData();

  const [attendanceLog, setAttendanceLog] = useState<AttendanceRecord[]>([]);
  
  useEffect(() => {
    // Mock initial data fetching inside useEffect to avoid server/client mismatch
    setAttendanceLog([
      { id: 1, employeeId: 'EMP-01', employeeName: 'Alice Johnson', time: new Date(Date.now() - 8 * 60 * 60 * 1000), status: 'Clocked In', method: 'Biometric' },
      { id: 2, employeeId: 'EMP-01', employeeName: 'Alice Johnson', time: new Date(Date.now() - 1 * 60 * 60 * 1000), status: 'Clocked Out', method: 'Biometric' },
      { id: 3, employeeId: 'EMP-02', employeeName: 'Bob Williams', time: new Date(Date.now() - 9 * 60 * 60 * 1000), status: 'Clocked In', method: 'Fingerprint' },
      { id: 4, employeeId: 'EMP-02', employeeName: 'Bob Williams', time: new Date(Date.now() - 30 * 60 * 1000), status: 'Clocked Out', method: 'Fingerprint' },
    ]);
  }, []);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const getCameraPermission = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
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
          description: 'Please enable camera permissions to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const recordAttendance = (action: 'Clocked In' | 'Clocked Out', method: AttendanceRecord['method']) => {
    const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
    
    const newRecord: AttendanceRecord = {
      id: Date.now(),
      employeeId: randomEmployee.id,
      employeeName: randomEmployee.name,
      time: new Date(),
      status: action,
      method: method
    };
    setAttendanceLog(prevLog => [newRecord, ...prevLog]);

    const description = `${newRecord.employeeName} has ${action.toLowerCase()} at ${newRecord.time.toLocaleTimeString()}`;

    toast({
      title: action,
      description: description,
    });
  };

  return (
    <>
      <PageHeader
        title="Biometric Attendance"
        description="Clock in/out with facial recognition or fingerprint."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Live Verification</CardTitle>
            <CardDescription>
              Position your face in the frame to clock in or out.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
              <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
              {hasCameraPermission === false && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
                    <Camera className="h-16 w-16 text-muted-foreground" />
                    <p className="mt-2 text-muted-foreground">Camera Unavailable</p>
                 </div>
              )}
            </div>

            {hasCameraPermission === false && (
                <Alert variant="destructive">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Allow camera access in your browser to use this feature.
                    </AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => recordAttendance('Clocked In', 'Biometric')} disabled={!hasCameraPermission}>Clock In</Button>
              <Button onClick={() => recordAttendance('Clocked Out', 'Biometric')} disabled={!hasCameraPermission} variant="outline">Clock Out</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fingerprint Scan</CardTitle>
            <CardDescription>
            Use the scanner to clock in or out.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-12">
            <Fingerprint className="h-32 w-32 text-muted-foreground" />
            <div className="grid grid-cols-2 gap-4 w-full pt-12">
              <Button onClick={() => recordAttendance('Clocked In', 'Fingerprint')}>Clock In</Button>
              <Button onClick={() => recordAttendance('Clocked Out', 'Fingerprint')} variant="outline">Clock Out</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
          <CardHeader>
            <CardTitle>Attendance Log</CardTitle>
            <CardDescription>
              A real-time log of daily employee attendance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceLog.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.employeeName}</TableCell>
                    <TableCell>{record.time.toLocaleTimeString()}</TableCell>
                    <TableCell>{record.method}</TableCell>
                    <TableCell>
                      <Badge variant={
                        record.status === 'Clocked In' ? 'default' : 'secondary'
                        }>
                        {record.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </>
  );
}
