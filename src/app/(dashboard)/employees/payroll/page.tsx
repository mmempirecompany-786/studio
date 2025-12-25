
'use client';

import { useEffect, useState, useMemo } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAppData } from '@/lib/app-data';
import type { AttendanceRecord, Employee } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type PayrollData = {
  employeeId: string;
  employeeName: string;
  role: Employee['role'];
  hourlyRate: number;
  totalHours: number;
  salary: number;
};

export default function PayrollPage() {
  const { employees } = useAppData();
  const [payroll, setPayroll] = useState<PayrollData[]>([]);

  // Using the same mock attendance data as the attendance page.
  // In a real app, this would come from a shared service or API.
  const [attendanceLog, setAttendanceLog] = useState<AttendanceRecord[]>([]);
  useEffect(() => {
    setAttendanceLog([
      { id: 1, employeeId: 'EMP-01', employeeName: 'Alice Johnson', time: new Date(Date.now() - 8 * 60 * 60 * 1000), status: 'Clocked In', method: 'Biometric' },
      { id: 2, employeeId: 'EMP-01', employeeName: 'Alice Johnson', time: new Date(Date.now() - 1 * 60 * 60 * 1000), status: 'Clocked Out', method: 'Biometric' },
      { id: 3, employeeId: 'EMP-02', employeeName: 'Bob Williams', time: new Date(Date.now() - 9 * 60 * 60 * 1000), status: 'Clocked In', method: 'Fingerprint' },
      { id: 4, employeeId: 'EMP-02', employeeName: 'Bob Williams', time: new Date(Date.now() - 30 * 60 * 1000), status: 'Clocked Out', method: 'Fingerprint' },
      { id: 5, employeeId: 'EMP-03', employeeName: 'Charlie Brown', time: new Date(Date.now() - 8.5 * 60 * 60 * 1000), status: 'Clocked In', method: 'Fingerprint' },
       { id: 6, employeeId: 'EMP-03', employeeName: 'Charlie Brown', time: new Date(Date.now() - 45 * 60 * 1000), status: 'Clocked Out', method: 'Fingerprint' },
    ]);
  }, []);

  const calculatePayroll = useMemo(() => {
    return employees.map(employee => {
      const employeeRecords = attendanceLog
        .filter(record => record.employeeId === employee.id)
        .sort((a, b) => a.time.getTime() - b.time.getTime());

      let totalHours = 0;
      let clockInTime: Date | null = null;

      employeeRecords.forEach(record => {
        if (record.status === 'Clocked In') {
          clockInTime = record.time;
        } else if (record.status === 'Clocked Out' && clockInTime) {
          const clockOutTime = record.time;
          const hoursWorked = (clockOutTime.getTime() - clockInTime.getTime()) / (1000 * 60 * 60);
          totalHours += hoursWorked;
          clockInTime = null; // Reset for next pair
        }
      });

      const salary = totalHours * employee.hourlyRate;
      
      return {
        employeeId: employee.id,
        employeeName: employee.name,
        role: employee.role,
        hourlyRate: employee.hourlyRate,
        totalHours: totalHours,
        salary: salary,
      };
    });
  }, [employees, attendanceLog]);

  useEffect(() => {
    setPayroll(calculatePayroll);
  }, [calculatePayroll]);

  return (
    <>
      <PageHeader
        title="Employee Payroll"
        description="Automatically generated salaries based on attendance."
      />
      <Card>
        <CardHeader>
          <CardTitle>Payroll Summary</CardTitle>
          <CardDescription>
            This report shows calculated salaries for the current period based on recorded work hours.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Hourly Rate</TableHead>
                <TableHead>Total Hours</TableHead>
                <TableHead>Calculated Salary</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payroll.map((p) => (
                <TableRow key={p.employeeId}>
                  <TableCell className="font-medium">{p.employeeName}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{p.role}</Badge>
                  </TableCell>
                  <TableCell>${p.hourlyRate.toFixed(2)}</TableCell>
                  <TableCell>{p.totalHours.toFixed(2)}</TableCell>
                  <TableCell className="font-semibold">${p.salary.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">Pay Now</Button>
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
