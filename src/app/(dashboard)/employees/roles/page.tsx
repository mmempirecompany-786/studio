'use client';

import { useState } from 'react';
import { MoreHorizontal, PlusCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/page-header';
import { navItems } from '@/components/sidebar-nav';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

type Role = {
  id: string;
  name: string;
  description: string;
  modules: string[];
};

const initialRoles: Role[] = [
  { id: '1', name: 'Manager', description: 'Has access to all modules.', modules: ['/', '/menu', '/inventory', '/orders', '/tables', '/reports', '/employees', '/settings', '/pos'] },
  { id: '2', name: 'Chef', description: 'Manages inventory and orders.', modules: ['/inventory', '/orders'] },
  { id: '3', name: 'Cashier', description: 'Handles POS and orders.', modules: ['/pos', '/orders'] },
  { id: '4', name: 'Delivery', description: 'Manages order delivery.', modules: ['/orders'] },
  { id: '5', name: 'Waiter', description: 'Manages orders and tables.', modules: ['/orders', '/tables'] },
];

const allModules: { href: string, label: string }[] = [];
const seenHrefs = new Set<string>();

navItems.forEach(item => {
    if (item.subItems) {
        if (!seenHrefs.has(item.href)) {
            allModules.push({ href: item.href, label: item.label });
            seenHrefs.add(item.href);
        }
        item.subItems.forEach(subItem => {
            if (!seenHrefs.has(subItem.href)) {
                allModules.push(subItem);
                seenHrefs.add(subItem.href);
            }
        });
    } else {
        if (!seenHrefs.has(item.href)) {
            allModules.push({ href: item.href, label: item.label });
            seenHrefs.add(item.href);
        }
    }
});


export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role>(initialRoles[0]);
  const [roleName, setRoleName] = useState('');
  const [roleDescription, setRoleDescription] = useState('');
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
      if (editingRole) {
        // Edit existing role
        const updatedRoles = roles.map((r) =>
            r.id === editingRole.id ? { ...r, name: roleName, description: roleDescription, modules: selectedModules } : r
        );
        setRoles(updatedRoles);
        if (selectedRole.id === editingRole.id) {
            setSelectedRole(updatedRoles.find(r => r.id === editingRole.id)!);
        }
      } else {
        // Add new role
        const newRole: Role = {
          id: `role-${Date.now()}`,
          name: roleName,
          description: roleDescription,
          modules: selectedModules,
        };
        setRoles([...roles, newRole]);
      }
      closeDialog();
    }
  };

  const handleDeleteRole = (roleId: string) => {
    setRoles(roles.filter((r) => r.id !== roleId));
    if (selectedRole.id === roleId && roles.length > 1) {
        setSelectedRole(roles[0]);
    } else if (roles.length <= 1) {
        setSelectedRole(null!);
    }
  };

  const openAddDialog = () => {
    setEditingRole(null);
    setRoleName('');
    setRoleDescription('');
    setSelectedModules([]);
    setIsDialogOpen(true);
  };
  
  const openEditDialog = (role: Role) => {
    setEditingRole(role);
    setRoleName(role.name);
    setRoleDescription(role.description);
    setSelectedModules(role.modules);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingRole(null);
    setRoleName('');
    setRoleDescription('');
    setSelectedModules([]);
  };

  return (
    <>
      <PageHeader title="Staff Roles & Permissions" description="Define roles and control access to different modules.">
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Role
        </Button>
      </PageHeader>
      
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>All Roles</CardTitle>
                    <CardDescription>Select a role to view or edit its permissions.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="flex flex-col">
                        {roles.map(role => (
                            <div
                                key={role.id}
                                onClick={() => setSelectedRole(role)}
                                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedRole(role); }}
                                role="button"
                                tabIndex={0}
                                className={cn(
                                    "flex items-center justify-between p-4 text-left w-full hover:bg-accent cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                                    selectedRole?.id === role.id && "bg-muted"
                                )}
                            >
                                <div className="grid gap-1">
                                    <p className="font-medium">{role.name}</p>
                                    <p className="text-sm text-muted-foreground">{role.description}</p>
                                </div>

                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button aria-haspopup="true" size="icon" variant="ghost" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => openEditDialog(role)}>
                                    Edit Role
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                    className="text-destructive"
                                    onClick={() => handleDeleteRole(role.id)}
                                    >
                                    Delete Role
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>{selectedRole?.name || 'No Role Selected'}</CardTitle>
                    <CardDescription>
                        {selectedRole ? `Modules and permissions assigned to the ${selectedRole.name} role.` : 'Select a role to see its permissions.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {selectedRole ? (
                        <div className="space-y-4">
                           <h3 className="font-medium">Assigned Modules</h3>
                           <div className="grid grid-cols-2 gap-4 rounded-lg border p-4">
                                {allModules.map((module, index) => (
                                    <div key={`${module.href}-${index}`} className="flex items-start space-x-3">
                                        <ShieldCheck className={cn(
                                            "h-5 w-5 mt-0.5",
                                            selectedRole.modules.includes(module.href) ? 'text-primary' : 'text-muted'
                                            )} />
                                        <div className="grid gap-0.5">
                                            <Label htmlFor={`module-${module.href}`} className="font-normal">
                                                {module.label}
                                            </Label>
                                            <p className="text-xs text-muted-foreground">
                                                {selectedRole.modules.includes(module.href) ? 'Access Granted' : 'Access Denied'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                           </div>
                           <Button variant="outline" onClick={() => openEditDialog(selectedRole)}>Edit Permissions</Button>
                        </div>
                    ) : (
                        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
                            <p className="text-muted-foreground">
                                Select a role from the list to view its permissions.
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingRole ? 'Edit Role' : 'Add New Role'}</DialogTitle>
            <DialogDescription>
              {editingRole ? 'Change the name and assigned modules for the role.' : 'Create a new role and assign modules.'}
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
                placeholder="e.g. Manager"
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role-desc" className="text-right">
                Description
              </Label>
              <Input
                id="role-desc"
                value={roleDescription}
                onChange={(e) => setRoleDescription(e.target.value)}
                className="col-span-3"
                placeholder="A short description of the role."
              />
            </div>
             <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right pt-2">
                    Permissions
                </Label>
                 <div className="col-span-3 grid grid-cols-2 gap-4 rounded-lg border p-4 max-h-64 overflow-y-auto">
                    {allModules.map((module, index) => (
                        <div key={`${module.href}-${index}-checkbox`} className="flex items-center space-x-2">
                        <Checkbox
                            id={`module-check-${module.href}-${index}`}
                            checked={selectedModules.includes(module.href)}
                            onCheckedChange={() => handleModuleToggle(module.href)}
                        />
                        <Label
                            htmlFor={`module-check-${module.href}-${index}`}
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
              {editingRole ? 'Save Changes' : 'Create Role'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
