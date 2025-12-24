'use client';

import { useState } from 'react';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/page-header';
import { navItems } from '@/components/sidebar-nav';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

type Role = {
  id: string;
  name: string;
  modules: string[];
};

const initialRoles: Role[] = [
  { id: '1', name: 'Manager', modules: ['/', '/menu', '/inventory', '/orders', '/tables', '/reports', '/employees', '/settings', '/pos'] },
  { id: '2', name: 'Chef', modules: ['/inventory', '/orders'] },
  { id: '3', name: 'Cashier', modules: ['/pos', '/orders'] },
  { id: '4', name: 'Delivery', modules: ['/orders'] },
  { id: '5', name: 'Waiter', modules: ['/orders', '/tables'] },
];

const allModules = navItems.flatMap(item => item.subItems ? [{href: item.href, label: item.label}, ...item.subItems] : {href: item.href, label: item.label});

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [roleName, setRoleName] = useState('');
  const [selectedModules, setSelectedModules] = useState<string[]>([]);

  const handleModuleToggle = (moduleId: string) => {
    setSelectedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const handleSaveRole = () => {
    if (roleName.trim()) {
      if (currentRole) {
        // Edit existing role
        setRoles(
          roles.map((r) =>
            r.id === currentRole.id ? { ...r, name: roleName, modules: selectedModules } : r
          )
        );
      } else {
        // Add new role
        const newRole: Role = {
          id: `role-${Date.now()}`,
          name: roleName,
          modules: selectedModules,
        };
        setRoles([...roles, newRole]);
      }
      closeDialog();
    }
  };

  const handleDeleteRole = (roleId: string) => {
    setRoles(roles.filter((r) => r.id !== roleId));
  };

  const openAddDialog = () => {
    setCurrentRole(null);
    setRoleName('');
    setSelectedModules([]);
    setIsDialogOpen(true);
  };
  
  const openEditDialog = (role: Role) => {
    setCurrentRole(role);
    setRoleName(role.name);
    setSelectedModules(role.modules);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setCurrentRole(null);
    setRoleName('');
    setSelectedModules([]);
  };

  return (
    <>
      <PageHeader title="Staff Roles" description="Manage the roles for your team members.">
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Role
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Roles</CardTitle>
          <CardDescription>
            A list of all roles in your restaurant and their assigned modules.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role Name</TableHead>
                <TableHead>Assigned Modules</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.map((role) => (
                <TableRow key={role.id}>
                  <TableCell className="font-medium">{role.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {role.modules.map(moduleId => {
                        const module = allModules.find(m => m.href === moduleId);
                        return module ? <Badge key={moduleId} variant="secondary">{module.label}</Badge> : null;
                      })}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => openEditDialog(role)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteRole(role.id)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{currentRole ? 'Edit Role' : 'Add New Role'}</DialogTitle>
            <DialogDescription>
              {currentRole ? 'Change the name and assigned modules for the role.' : 'Create a new role and assign modules.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role-name" className="text-right">
                Name
              </Label>
              <Input
                id="role-name"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                className="col-span-3"
              />
            </div>
             <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right pt-2">
                    Modules
                </Label>
                 <div className="col-span-3 grid grid-cols-2 gap-4 rounded-lg border p-4 max-h-64 overflow-y-auto">
                    {allModules.map((module) => (
                        <div key={module.href} className="flex items-center space-x-2">
                        <Checkbox
                            id={`module-${module.href}`}
                            checked={selectedModules.includes(module.href)}
                            onCheckedChange={() => handleModuleToggle(module.href)}
                        />
                        <Label
                            htmlFor={`module-${module.href}`}
                            className="font-normal"
                        >
                            {module.label}
                        </Label>
                        </div>
                    ))}
                </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveRole}>
              {currentRole ? 'Save Changes' : 'Create Role'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
