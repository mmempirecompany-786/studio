
'use client';
import { useState, useEffect } from 'react';
import type { MenuItem, Order, Employee, InventoryItem, Table, Customer, Transaction, InventoryCategory, InventoryUnit, Floor, Kitchen } from "@/types";

const APP_DATA_KEY = 'fastfood-admin-data';

// --- INITIAL MOCK DATA ---

const initialMockMenuItems: MenuItem[] = [
    { id: "sh-1", name: "Chicken Shawarma", category: "Shawarma", price: 200, imageUrl: "https://picsum.photos/seed/shawarma1/200/200", imageHint: "chicken shawarma", kitchenId: "k3" },
    { id: "sh-2", name: "Chicken Shawarma (L)", category: "Shawarma", price: 260, imageUrl: "https://picsum.photos/seed/shawarma2/200/200", imageHint: "large shawarma", kitchenId: "k3" },
    { id: "pa-1", name: "Chicken Paratha Roll", category: "Paratha", price: 290, imageUrl: "https://picsum.photos/seed/paratha1/200/200", imageHint: "paratha roll", kitchenId: "k1" },
    { id: "bu-1", name: "Zinger Burger", category: "Burgers", price: 320, imageUrl: "https://picsum.photos/seed/burger1/200/200", imageHint: "zinger burger", kitchenId: "k3" },
    { id: "cs-1", name: "Chicken Soup", category: "Soups", price: 120, imageUrl: "https://picsum.photos/seed/soup1/200/200", imageHint: "chicken soup", kitchenId: "k1" },
    { id: "cf-3", name: "5 Piece Hot Wings", category: "Fried Chicken", price: 380, imageUrl: "https://picsum.photos/seed/wings1/200/200", imageHint: "hot wings", kitchenId: "k3" },
    { id: "pl-1", name: "Shawarma Platter (Half)", category: "Platters", price: 400, imageUrl: "https://picsum.photos/seed/platter1/200/200", imageHint: "shawarma platter", kitchenId: "k1" },
    { id: "pasta-1", name: "Crispy Pasta", category: "Pasta", price: 0, imageUrl: "https://picsum.photos/seed/pasta1/200/200", imageHint: "crispy pasta", kitchenId: "k1", variations: [{ name: "Half", price: 490 }, { name: "Full", price: 640 }] },
];

const initialMockEmployees: Employee[] = [
  { id: "EMP-01", name: "Alice Johnson", role: "Manager", email: "alice@example.com", phone: "123-456-7890", hireDate: new Date("2022-01-15"), walletBalance: 150.75 },
  { id: "EMP-02", name: "Bob Williams", role: "Chef", email: "bob@example.com", phone: "123-456-7891", hireDate: new Date("2022-03-20"), walletBalance: 200.00 },
  { id: "EMP-03", name: "Charlie Brown", role: "Cashier", email: "charlie@example.com", phone: "123-456-7892", hireDate: new Date("2023-05-10"), walletBalance: 50.25 },
];

const initialMockOrders: Order[] = [
  { id: "ORD-001", token: "ABT45E", customerName: "John Doe", items: [{ menuItem: initialMockMenuItems[0], quantity: 1, note: "extra spicy" }, { menuItem: initialMockMenuItems[3], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 520, tableId: 'T-02', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-002", token: "G3R2G2", customerName: "Jane Smith", items: [{ menuItem: initialMockMenuItems[1], quantity: 2 }], status: "New", createdAt: new Date(), total: 520, paymentStatus: 'Unpaid', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown" },
];

const initialMockCustomers: Customer[] = [
  { id: "CUST-01", name: "Liam Smith", email: "liam.smith@email.com", phone: "202-555-0182", joinDate: new Date("2023-01-15"), walletBalance: 50.00 },
  { id: "CUST-02", name: "Olivia Johnson", email: "olivia.johnson@email.com", phone: "202-555-0147", joinDate: new Date("2023-02-20"), walletBalance: 25.50 },
];

const initialMockInventory: InventoryItem[] = [
  { id: "INV-01", name: "Pizza Dough", stock: 50, capacity: 100, unit: "units" },
  { id: "INV-02", name: "Tomato Sauce", stock: 40, capacity: 80, unit: "liters" },
  { id: "INV-03", name: "Mozzarella Cheese", stock: 30, capacity: 60, unit: "kg" },
];

const initialMockTables: Table[] = [
    { id: 'T-01', name: 'Table 1', area: 'Main Dining Room', capacity: 4, status: 'Available' },
    { id: 'T-02', name: 'Table 2', area: 'Main Dining Room', capacity: 4, status: 'Occupied' },
];

const initialMockTransactions: Transaction[] = [
  { id: 'txn_1', type: 'deposit', amount: 500.00, date: new Date('2023-10-26T10:00:00Z'), status: 'Completed' },
  { id: 'txn_2', type: 'payment', amount: -25.50, date: new Date('2023-10-25T14:30:00Z'), status: 'Completed' },
];

const initialMockInventoryCategories: InventoryCategory[] = [
  { id: '1', name: 'Produce', description: 'Fresh fruits and vegetables.' },
  { id: '2', name: 'Dairy', description: 'Milk, cheese, and other dairy products.' },
];

const initialMockInventoryUnits: InventoryUnit[] = [
  { id: '1', name: 'Kilogram', abbreviation: 'kg' },
  { id: '2', name: 'Grams', abbreviation: 'g' },
  { id: '3', name: 'Liters', abbreviation: 'L' },
];

const initialMockFloors: Floor[] = [
    { id: 'floor-1', name: 'Main Dining Room' },
    { id: 'floor-2', name: 'Patio' },
    { id: 'floor-3', name: 'Bar' },
];

const initialMockKitchens: Kitchen[] = [
    { id: 'k1', name: 'Main Kitchen', description: 'Primary kitchen for all main courses.' },
    { id: 'k2', name: 'Bar Station', description: 'Handles all beverage orders.' },
    { id: 'k3', name: 'Grill Station', description: 'Dedicated to grilled items.' },
];

const initialMockSalesData = {
    weeklySales: [
        { name: 'Mon', revenue: 2200 }, { name: 'Tue', revenue: 1900 }, { name: 'Wed', revenue: 2500 },
        { name: 'Thu', revenue: 2300 }, { name: 'Fri', revenue: 3100 }, { name: 'Sat', revenue: 3800 },
        { name: 'Sun', revenue: 3500 },
    ],
    popularItems: [
        { name: 'Classic Burger', sales: 450, fill: "hsl(var(--chart-1))" },
        { name: 'French Fries', sales: 620, fill: "hsl(var(--chart-2))" },
        { name: 'Cola', sales: 550, fill: "hsl(var(--chart-4))" },
    ]
};

// --- DATA PERSISTENCE LOGIC ---

type AppData = {
    menuItems: MenuItem[];
    orders: Order[];
    employees: Employee[];
    inventory: InventoryItem[];
    tables: Table[];
    customers: Customer[];
    transactions: Transaction[];
    inventoryCategories: InventoryCategory[];
    inventoryUnits: InventoryUnit[];
    floors: Floor[];
    kitchens: Kitchen[];
};

const getInitialData = (): AppData => {
  if (typeof window === 'undefined') {
    return {
      menuItems: initialMockMenuItems,
      orders: initialMockOrders,
      employees: initialMockEmployees,
      inventory: initialMockInventory,
      tables: initialMockTables,
      customers: initialMockCustomers,
      transactions: initialMockTransactions,
      inventoryCategories: initialMockInventoryCategories,
      inventoryUnits: initialMockInventoryUnits,
      floors: initialMockFloors,
      kitchens: initialMockKitchens,
    };
  }

  const savedData = localStorage.getItem(APP_DATA_KEY);
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData);
      // Dates need to be re-hydrated
      parsedData.orders.forEach((o: Order) => o.createdAt = new Date(o.createdAt));
      parsedData.employees.forEach((e: Employee) => e.hireDate = new Date(e.hireDate));
      parsedData.customers.forEach((c: Customer) => c.joinDate = new Date(c.joinDate));
      parsedData.transactions.forEach((t: Transaction) => t.date = new Date(t.date));
      // Ensure all keys from initial data are present
      return {
        ...{ // default mock data
            menuItems: initialMockMenuItems,
            orders: initialMockOrders,
            employees: initialMockEmployees,
            inventory: initialMockInventory,
            tables: initialMockTables,
            customers: initialMockCustomers,
            transactions: initialMockTransactions,
            inventoryCategories: initialMockInventoryCategories,
            inventoryUnits: initialMockInventoryUnits,
            floors: initialMockFloors,
            kitchens: initialMockKitchens,
        },
        ...parsedData // saved data overrides defaults
      };
    } catch (e) {
      console.error("Failed to parse data from localStorage", e);
      // Fallback to initial mock data if parsing fails
    }
  }

  return {
    menuItems: initialMockMenuItems,
    orders: initialMockOrders,
    employees: initialMockEmployees,
    inventory: initialMockInventory,
    tables: initialMockTables,
    customers: initialMockCustomers,
    transactions: initialMockTransactions,
    inventoryCategories: initialMockInventoryCategories,
    inventoryUnits: initialMockInventoryUnits,
    floors: initialMockFloors,
    kitchens: initialMockKitchens,
  };
};

// Global state holders, initialized once.
export let initialMenuItems: MenuItem[] = getInitialData().menuItems;
export let initialOrders: Order[] = getInitialData().orders;
export let initialEmployees: Employee[] = getInitialData().employees;
export let initialInventory: InventoryItem[] = getInitialData().inventory;
export let initialTables: Table[] = getInitialData().tables;
export let initialCustomers: Customer[] = getInitialData().customers;
export let initialTransactions: Transaction[] = getInitialData().transactions;
export const salesData = initialMockSalesData;


// --- REACT HOOK for using and updating data ---

export function useAppData() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const [menuItems, setMenuItemsState] = useState<MenuItem[]>(() => isClient ? getInitialData().menuItems : initialMockMenuItems);
  const [orders, setOrdersState] = useState<Order[]>(() => isClient ? getInitialData().orders : initialMockOrders);
  const [employees, setEmployeesState] = useState<Employee[]>(() => isClient ? getInitialData().employees : initialMockEmployees);
  const [inventory, setInventoryState] = useState<InventoryItem[]>(() => isClient ? getInitialData().inventory : initialMockInventory);
  const [tables, setTablesState] = useState<Table[]>(() => isClient ? getInitialData().tables : initialMockTables);
  const [customers, setCustomersState] = useState<Customer[]>(() => isClient ? getInitialData().customers : initialMockCustomers);
  const [transactions, setTransactionsState] = useState<Transaction[]>(() => isClient ? getInitialData().transactions : initialMockTransactions);
  const [inventoryCategories, setInventoryCategoriesState] = useState<InventoryCategory[]>(() => isClient ? getInitialData().inventoryCategories : initialMockInventoryCategories);
  const [inventoryUnits, setInventoryUnitsState] = useState<InventoryUnit[]>(() => isClient ? getInitialData().inventoryUnits : initialMockInventoryUnits);
  const [floors, setFloorsState] = useState<Floor[]>(() => isClient ? getInitialData().floors : initialMockFloors);
  const [kitchens, setKitchensState] = useState<Kitchen[]>(() => isClient ? getInitialData().kitchens : initialMockKitchens);

  const saveData = (data: AppData) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(APP_DATA_KEY, JSON.stringify(data));
    }
  };

  const createSetter = <T,>(setter: React.Dispatch<React.SetStateAction<T>>, key: keyof AppData) => (newValue: T | ((prev: T) => T)) => {
    setter(prev => {
        const valueToSet = typeof newValue === 'function' ? (newValue as (prev: T) => T)(prev) : newValue;
        const currentData = getInitialData();
        saveData({ ...currentData, [key]: valueToSet });
        return valueToSet;
    });
  };

  useEffect(() => {
    if(isClient) {
        const data = getInitialData();
        setMenuItemsState(data.menuItems);
        setOrdersState(data.orders);
        setEmployeesState(data.employees);
        setInventoryState(data.inventory);
        setTablesState(data.tables);
        setCustomersState(data.customers);
        setTransactionsState(data.transactions);
        setInventoryCategoriesState(data.inventoryCategories);
        setInventoryUnitsState(data.inventoryUnits);
        setFloorsState(data.floors);
        setKitchensState(data.kitchens);
    }
  }, [isClient]);

  return {
    initialMenuItems: menuItems, // renamed for components that expect it
    menuItems, setMenuItems: createSetter(setMenuItemsState, 'menuItems'),
    orders, setOrders: createSetter(setOrdersState, 'orders'),
    employees, setEmployees: createSetter(setEmployeesState, 'employees'),
    inventory, setInventory: createSetter(setInventoryState, 'inventory'),
    tables, setTables: createSetter(setTablesState, 'tables'),
    customers, setCustomers: createSetter(setCustomersState, 'customers'),
    transactions, setTransactions: createSetter(setTransactionsState, 'transactions'),
    inventoryCategories, setInventoryCategories: createSetter(setInventoryCategoriesState, 'inventoryCategories'),
    inventoryUnits, setInventoryUnits: createSetter(setInventoryUnitsState, 'inventoryUnits'),
    floors, setFloors: createSetter(setFloorsState, 'floors'),
    kitchens, setKitchens: createSetter(setKitchensState, 'kitchens'),
    salesData: initialMockSalesData
  };
}
