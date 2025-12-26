

'use client';

import { MoreHorizontal, PlusCircle } from "lucide-react";
import { useAppData } from "@/lib/app-data";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/page-header";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { OrderDate } from "@/app/(dashboard)/orders/pending/order-date";

export default function AllEmployeesPage() {
  const { employees } = useAppData();

  const userAvatars = {
    "EMP-01": PlaceHolderImages.find((img) => img.id === "user1"),
    "EMP-02": PlaceHolderImages.find((img) => img.id === "user2"),
  };

  return (
    <>
      <PageHeader title="All Staff" description="Manage your team members and their roles.">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Staff
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>
            A list of all staff members at your restaurant.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden md:table-cell">Hire Date</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">
                     <div className="flex items-center gap-3">
                        <Avatar>
                            {/* @ts-ignore */}
                            {userAvatars[employee.id] && (
                                 <AvatarImage src={userAvatars[employee.id]?.imageUrl} alt={employee.name} data-ai-hint={userAvatars[employee.id]?.imageHint} />
                            )}
                            <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="grid">
                           <span className="font-medium">{employee.name}</span>
                           <span className="text-sm text-muted-foreground md:hidden">{employee.email}</span>
                        </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{employee.role}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {employee.email}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <OrderDate date={employee.hireDate} options={{ year: 'numeric', month: 'long', day: 'numeric' }} />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>1-{employees.length}</strong> of <strong>{employees.length}</strong> staff
          </div>
        </CardFooter>
      </Card>
    </>
  );
}
