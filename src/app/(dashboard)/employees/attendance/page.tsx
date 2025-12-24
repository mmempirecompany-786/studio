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
import { Camera, Fingerprint, KeyRound } from 'lucide-react';
import { employees } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type AttendanceRecord = {
  id: number;
  employeeName: string;
  time: Date;
  status: 'Clocked In' | 'Clocked Out' | 'Pending Approval';
  method: 'Biometric' | 'Fingerprint' | 'ID';
};

export default function AttendancePage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();
  const [employeeId, setEmployeeId] = useState('');

  const [attendanceLog, setAttendanceLog] = useState<AttendanceRecord[]>([
    { id: 1, employeeName: 'Alice Johnson', time: new Date(Date.now() - 3 * 60 * 60 * 1000), status: 'Clocked In', method: 'Biometric' },
    { id: 2, employeeName: 'Bob Williams', time: new Date(Date.now() - 2 * 60 * 60 * 1000), status: 'Clocked In', method: 'Fingerprint' },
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

  const recordAttendance = (action: 'Clocked In' | 'Clocked Out' | 'Pending Approval', method: AttendanceRecord['method'], employeeName?: string) => {
    let name = employeeName;
    if (!name) {
      const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
      name = randomEmployee.name;
    }
    
    const newRecord: AttendanceRecord = {
      id: Date.now(),
      employeeName: name,
      time: new Date(),
      status: action,
      method: method
    };
    setAttendanceLog(prevLog => [newRecord, ...prevLog]);

    const description = `${newRecord.employeeName} has ${action === 'Pending Approval' ? 'requested to clock in/out' : `successfully ${action.toLowerCase()}`} at ${newRecord.time.toLocaleTimeString()}`;

    toast({
      title: action === 'Pending Approval' ? 'Request Sent' : action,
      description: description,
    });
  };

  const handleIdLogin = (action: 'Clocked In' | 'Clocked Out') => {
    const employee = employees.find(e => e.id === employeeId.toUpperCase());
    if (employee) {
        recordAttendance('Pending Approval', 'ID', employee.name);
        setEmployeeId('');
    } else {
        toast({
            variant: 'destructive',
            title: 'Invalid Employee ID',
            description: 'Please enter a valid employee ID.',
        });
    }
  }

  const handleApproval = (recordId: number, approved: boolean) => {
    if (approved) {
      setAttendanceLog(prevLog => 
        prevLog.map(record => 
          record.id === recordId ? { ...record, status: 'Clocked In', time: new Date() } : record
        )
      );
      toast({
        title: 'Request Approved',
        description: `The attendance request has been approved.`,
      });
    } else {
      setAttendanceLog(prevLog => prevLog.filter(record => record.id !== recordId));
      toast({
        variant: 'destructive',
        title: 'Request Denied',
        description: `The attendance request has been denied.`,
      });
    }
  }


  return (
    <>
      <PageHeader
        title="Biometric Attendance"
        description="Clock in and out using facial recognition or fingerprint scan."
      />
      <div className="grid gap-8 lg:grid-cols-3">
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
              <Button onClick={() => recordAttendance('Clocked In', 'Biometric')} disabled={!hasCameraPermission}>Clock In</Button>
              <Button onClick={() => recordAttendance('Clocked Out', 'Biometric')} disabled={!hasCameraPermission} variant="outline">Clock Out</Button>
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
          <CardContent className="flex flex-col items-center justify-center pt-12">
            <Fingerprint className="h-32 w-32 text-muted-foreground" />
            <div className="grid grid-cols-2 gap-4 w-full pt-12">
              <Button onClick={() => recordAttendance('Clocked In', 'Fingerprint')}>Clock In</Button>
              <Button onClick={() => recordAttendance('Clocked Out', 'Fingerprint')} variant="outline">Clock Out</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Login with ID</CardTitle>
            <CardDescription>
                Enter your Employee ID to request clock-in or out.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-12 space-y-6">
              <KeyRound className="h-32 w-32 text-muted-foreground" />
              <div className="w-full space-y-2">
                  <Label htmlFor="employee-id">Employee ID</Label>
                  <Input 
                    id="employee-id" 
                    placeholder="e.g., EMP-01" 
                    value={employeeId} 
                    onChange={(e) => setEmployeeId(e.target.value)}
                  />
              </div>
              <div className="grid grid-cols-2 gap-4 w-full">
                <Button onClick={() => handleIdLogin('Clocked In')}>Request Clock-In</Button>
                <Button onClick={() => handleIdLogin('Clocked Out')} variant="outline">Request Clock-Out</Button>
              </div>
          </CardContent>
        </Card>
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
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceLog.map((record, index) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.employeeName}</TableCell>
                    <TableCell>{record.time.toLocaleTimeString()}</TableCell>
                    <TableCell>{record.method}</TableCell>
                    <TableCell>
                      <Badge variant={
                        record.status === 'Clocked In' ? 'default' : 
                        record.status === 'Pending Approval' ? 'destructive' : 
                        'secondary'
                        }>
                        {record.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        {record.status === 'Pending Approval' && (
                            <div className="flex gap-2 justify-end">
                                <Button size="sm" variant="outline" onClick={() => handleApproval(record.id, true)}>Approve</Button>
                                <Button size="sm" variant="destructive" onClick={() => handleApproval(record.id, false)}>Deny</Button>
                            </div>
                        )}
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
