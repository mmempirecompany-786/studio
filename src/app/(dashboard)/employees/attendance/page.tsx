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
import { Camera, Fingerprint, LogIn } from 'lucide-react';
import { employees } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type AttendanceRecord = {
  employeeName: string;
  time: Date;
  status: 'Clocked In' | 'Clocked Out';
};

export default function AttendancePage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();
  const [employeeId, setEmployeeId] = useState('');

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

  const recordAttendance = (action: 'Clocked In' | 'Clocked Out', employeeIdInput?: string) => {
    let employee;
    if (employeeIdInput) {
      employee = employees.find(e => e.id.toLowerCase() === employeeIdInput.toLowerCase());
    } else {
      employee = employees[Math.floor(Math.random() * employees.length)];
    }

    if (!employee) {
        toast({
            variant: 'destructive',
            title: 'Invalid Employee ID',
            description: 'Please enter a valid employee ID.',
        });
        return;
    }

    const newRecord: AttendanceRecord = {
      employeeName: employee.name,
      time: new Date(),
      status: action,
    };
    setAttendanceLog(prevLog => [newRecord, ...prevLog]);
    toast({
      title: action,
      description: `${newRecord.employeeName} has successfully ${action.toLowerCase()} at ${newRecord.time.toLocaleTimeString()}`,
    });
    setEmployeeId(''); // Clear input after recording
  };

  return (
    <>
      <PageHeader
        title="Biometric Attendance"
        description="Clock in and out using facial recognition, fingerprint scan, or Login ID."
      />
      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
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
              <Button onClick={() => recordAttendance('Clocked In')} disabled={!hasCameraPermission}>Clock In</Button>
              <Button onClick={() => recordAttendance('Clocked Out')} disabled={!hasCameraPermission} variant="outline">Clock Out</Button>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-8">
            <Card>
            <CardHeader>
                <CardTitle>Login ID</CardTitle>
                <CardDescription>
                Enter your Employee ID to clock in or out.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex items-center justify-center">
                    <LogIn className="h-24 w-24 text-muted-foreground" />
                 </div>
                <div className="space-y-2">
                    <Label htmlFor="employeeId">Employee ID</Label>
                    <Input id="employeeId" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} placeholder="e.g., EMP-01" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                <Button onClick={() => recordAttendance('Clocked In', employeeId)}>Clock In</Button>
                <Button onClick={() => recordAttendance('Clocked Out', employeeId)} variant="outline">Clock Out</Button>
                </div>
            </CardContent>
            </Card>
            <Card>
            <CardHeader>
                <CardTitle>Fingerprint Scan</CardTitle>
                <CardDescription>
                Use the fingerprint scanner to clock in or out.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 flex flex-col items-center justify-center h-full">
                <Fingerprint className="h-24 w-24 text-muted-foreground" />
                <div className="grid grid-cols-2 gap-4 w-full pt-4">
                <Button onClick={() => recordAttendance('Clocked In')}>Clock In with Fingerprint</Button>
                <Button onClick={() => recordAttendance('Clocked Out')} variant="outline">Clock Out with Fingerprint</Button>
                </div>
            </CardContent>
            </Card>
        </div>
      </div>

      <Card className="mt-8">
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
    </>
  );
}
