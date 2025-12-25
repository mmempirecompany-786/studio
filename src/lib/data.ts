
import type { MenuItem, Order, Employee, InventoryItem, Table, Customer, MenuItemVariation, Transaction } from "@/types";
import { 
    initialMenuItems,
    initialOrders,
    initialEmployees,
    initialInventory,
    initialTables,
    initialCustomers,
    initialTransactions,
    salesData as initialSalesData,
} from '@/lib/app-data';

export let menuItems: MenuItem[] = initialMenuItems;
export let orders: Order[] = initialOrders;
export let employees: Employee[] = initialEmployees;
export let inventory: InventoryItem[] = initialInventory;
export let tables: Table[] = initialTables;
export let customers: Customer[] = initialCustomers;
export let transactions: Transaction[] = initialTransactions;
export let salesData = initialSalesData;
