
'use client';
import { useState, useEffect, useCallback } from 'react';
import type { MenuItem, Order, Employee, InventoryItem, Table, Customer, Transaction, InventoryCategory, InventoryUnit, Floor, Kitchen, ModifierGroup } from "@/types";

const APP_DATA_KEY = 'fastfood-admin-data';

// --- INITIAL MOCK DATA ---

const initialMockMenuItems: MenuItem[] = [
    // From Image 1
    { id: "sh-1", name: "Chicken Shawarma", category: "Shawarma", price: 200, imageUrl: "https://picsum.photos/seed/shawarma1/200/200", imageHint: "chicken shawarma", kitchenId: "k3" },
    { id: "sh-2", name: "Chicken Shawarma (L)", category: "Shawarma", price: 260, imageUrl: "https://picsum.photos/seed/shawarma2/200/200", imageHint: "large shawarma", kitchenId: "k3" },
    { id: "pa-1", name: "Chicken Paratha Roll", category: "Paratha", price: 290, imageUrl: "https://picsum.photos/seed/paratha1/200/200", imageHint: "paratha roll", kitchenId: "k1" },
    { id: "bu-1", name: "Zinger Burger", category: "Burgers", price: 320, imageUrl: "https://picsum.photos/seed/burger1/200/200", imageHint: "zinger burger", kitchenId: "k3", modifierGroupIds: ["mod-1"] },
    { id: "bu-2", name: "Zinger Burger Cheese", category: "Burgers", price: 360, imageUrl: "https://picsum.photos/seed/burger2/200/200", imageHint: "zinger cheese burger", kitchenId: "k3", modifierGroupIds: ["mod-1"] },
    { id: "bu-3", name: "Chicken Burger", category: "Burgers", price: 280, imageUrl: "https://picsum.photos/seed/burger3/200/200", imageHint: "chicken burger", kitchenId: "k3", modifierGroupIds: ["mod-1"] },
    { id: "bu-4", name: "Chicken Burger Cheese", category: "Burgers", price: 320, imageUrl: "https://picsum.photos/seed/burger4/200/200", imageHint: "chicken cheese burger", kitchenId: "k3", modifierGroupIds: ["mod-1"] },
    { id: "bu-5", name: "Tower Burger", category: "Burgers", price: 480, imageUrl: "https://picsum.photos/seed/burger5/200/200", imageHint: "tower burger", kitchenId: "k3", modifierGroupIds: ["mod-1"] },
    { id: "bu-6", name: "Tikka Burger", category: "Burgers", price: 280, imageUrl: "https://picsum.photos/seed/burger6/200/200", imageHint: "tikka burger", kitchenId: "k3" },
    { id: "bu-7", name: "Chapli Burger", category: "Burgers", price: 280, imageUrl: "https://picsum.photos/seed/burger7/200/200", imageHint: "chapli burger", kitchenId: "k3" },
    { id: "cs-1", name: "Chicken Soup", category: "Soups", price: 120, imageUrl: "https://picsum.photos/seed/soup1/200/200", imageHint: "chicken soup", kitchenId: "k1" },
    { id: "cf-1", name: "1 Piece Chicken", category: "Fried Chicken", price: 220, imageUrl: "https://picsum.photos/seed/chicken1/200/200", imageHint: "fried chicken", kitchenId: "k3" },
    { id: "cf-2", name: "5 Piece Hot Wings", category: "Fried Chicken", price: 380, imageUrl: "https://picsum.photos/seed/wings1/200/200", imageHint: "hot wings", kitchenId: "k3" },
    { id: "cf-3", name: "10 Piece Hot Wings", category: "Fried Chicken", price: 750, imageUrl: "https://picsum.photos/seed/wings2/200/200", imageHint: "hot wings bucket", kitchenId: "k3" },
    { id: "pl-1", name: "Shawarma Platter", category: "Platters", price: 0, imageUrl: "https://picsum.photos/seed/platter1/200/200", imageHint: "shawarma platter", kitchenId: "k1", variations: [{ name: "Half", price: 400 }, { name: "Full", price: 600 }] },
    { id: "pasta-1", name: "Crispy Pasta", category: "Pasta", price: 0, imageUrl: "https://picsum.photos/seed/pasta1/200/200", imageHint: "crispy pasta", kitchenId: "k1", variations: [{ name: "Half", price: 490 }, { name: "Full", price: 640 }] },

    // From Image 2
    { id: "deal-1", name: "Family Feast 1", category: "Deals", price: 3990, imageUrl: "https://picsum.photos/seed/deal1/200/200", imageHint: "family food deal", kitchenId: "k1" },
    { id: "deal-2", name: "Family Feast 2", category: "Deals", price: 1190, imageUrl: "https://picsum.photos/seed/deal2/200/200", imageHint: "family food deal", kitchenId: "k1" },
    { id: "deal-3", name: "Crispy Deal 1", category: "Deals", price: 1250, imageUrl: "https://picsum.photos/seed/deal3/200/200", imageHint: "crispy chicken deal", kitchenId: "k1" },
    { id: "deal-4", name: "Crispy Deal 2", category: "Deals", price: 1590, imageUrl: "https://picsum.photos/seed/deal4/200/200", imageHint: "crispy chicken deal", kitchenId: "k1" },
    { id: "deal-5", name: "Crispy Deal 3", category: "Deals", price: 1890, imageUrl: "https://picsum.photos/seed/deal5/200/200", imageHint: "crispy chicken deal", kitchenId: "k1" },
    { id: "deal-6", name: "Wow Deal 1", category: "Deals", price: 1990, imageUrl: "https://picsum.photos/seed/deal6/200/200", imageHint: "burger deal", kitchenId: "k1" },
    { id: "deal-7", name: "Wow Deal 2", category: "Deals", price: 2890, imageUrl: "https://picsum.photos/seed/deal7/200/200", imageHint: "burger deal", kitchenId: "k1" },
    { id: "deal-8", name: "Platter Deal", category: "Deals", price: 3200, imageUrl: "https://picsum.photos/seed/deal8/200/200", imageHint: "platter deal", kitchenId: "k1" },
    { id: "deal-9", name: "Pizza Deal 1", category: "Deals", price: 2690, imageUrl: "https://picsum.photos/seed/deal9/200/200", imageHint: "pizza deal", kitchenId: "k1" },
    { id: "deal-10", name: "Twister Deal", category: "Deals", price: 490, imageUrl: "https://picsum.photos/seed/deal10/200/200", imageHint: "wrap deal", kitchenId: "k1" },
    { id: "deal-11", name: "Zinger Deal", category: "Deals", price: 990, imageUrl: "https://picsum.photos/seed/deal11/200/200", imageHint: "zinger deal", kitchenId: "k1" },
    { id: "deal-12", name: "Burger Deal", category: "Deals", price: 890, imageUrl: "https://picsum.photos/seed/deal12/200/200", imageHint: "burger deal", kitchenId: "k1" },
    { id: "deal-13", name: "Pizza Deal 2", category: "Deals", price: 1350, imageUrl: "https://picsum.photos/seed/deal13/200/200", imageHint: "pizza deal", kitchenId: "k1" },
    { id: "deal-14", name: "Pizza Deal 3", category: "Deals", price: 1290, imageUrl: "https://picsum.photos/seed/deal14/200/200", imageHint: "pizza deal", kitchenId: "k1" },
    { id: "deal-15", name: "Pizza Deal 4", category: "Deals", price: 1390, imageUrl: "https://picsum.photos/seed/deal15/200/200", imageHint: "pizza deal", kitchenId: "k1" },
    { id: "deal-16", name: "Pizza Deal 5", category: "Deals", price: 2190, imageUrl: "https://picsum.photos/seed/deal16/200/200", imageHint: "pizza deal", kitchenId: "k1" },
    { id: "deal-17", name: "Student Deal", category: "Deals", price: 2290, imageUrl: "https://picsum.photos/seed/deal17/200/200", imageHint: "student deal", kitchenId: "k1" },
    { id: "piz-1", name: "Chicken Tikka Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "tikka pizza", kitchenId: "k2", variations: [{ name: "S", price: 520 }, { name: "M", price: 840 }, { name: "L", price: 1190 }, { name: "XL", price: 1790 }] },
    { id: "piz-2", name: "Chicken Fajita Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "fajita pizza", kitchenId: "k2", variations: [{ name: "S", price: 520 }, { name: "M", price: 840 }, { name: "L", price: 1190 }, { name: "XL", price: 1790 }] },
    { id: "piz-3", name: "Hot & Spicy Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza3/200/200", imageHint: "spicy pizza", kitchenId: "k2", variations: [{ name: "S", price: 520 }, { name: "M", price: 840 }, { name: "L", price: 1190 }, { name: "XL", price: 1790 }] },
    { id: "wrap-1", name: "Crispy Twister", category: "Wraps", price: 350, imageUrl: "https://picsum.photos/seed/wrap1/200/200", imageHint: "crispy wrap", kitchenId: "k3" },
    { id: "san-1", name: "Club Sandwich", category: "Sandwich", price: 420, imageUrl: "https://picsum.photos/seed/sandwich1/200/200", imageHint: "club sandwich", kitchenId: "k1" },
    { id: "san-2", name: "Chicken Sandwich", category: "Sandwich", price: 420, imageUrl: "https://picsum.photos/seed/sandwich2/200/200", imageHint: "chicken sandwich", kitchenId: "k1" },
    { id: "fr-1", name: "Fries", category: "Fries", price: 0, imageUrl: "https://picsum.photos/seed/fries1/200/200", imageHint: "french fries", kitchenId: "k3", variations: [{ name: "S", price: 150 }, { name: "M", price: 290 }, { name: "L", price: 440 }] },
    { id: "des-1", name: "Brownie", category: "Desserts", price: 360, imageUrl: "https://picsum.photos/seed/dessert1/200/200", imageHint: "chocolate brownie", kitchenId: "k2" },
    { id: "ms-1", name: "Oreo Shake", category: "Milk Shake", price: 280, imageUrl: "https://picsum.photos/seed/shake1/200/200", imageHint: "oreo milkshake", kitchenId: "k2" },
    { id: "ms-2", name: "Strawberry Shake", category: "Milk Shake", price: 200, imageUrl: "https://picsum.photos/seed/shake2/200/200", imageHint: "strawberry milkshake", kitchenId: "k2" },
];

const initialMockEmployees: Employee[] = [
  { id: "EMP-01", name: "Alice Johnson", role: "Manager", email: "alice@example.com", phone: "123-456-7890", hireDate: new Date("2022-01-15"), walletBalance: 150.75, hourlyRate: 25 },
  { id: "EMP-02", name: "Bob Williams", role: "Chef", email: "bob@example.com", phone: "123-456-7891", hireDate: new Date("2022-03-20"), walletBalance: 200.00, hourlyRate: 20 },
  { id: "EMP-03", name: "Charlie Brown", role: "Cashier", email: "charlie@example.com", phone: "123-456-7892", hireDate: new Date("2023-05-10"), walletBalance: 50.25, hourlyRate: 15 },
  { id: 'EMP-04', name: 'David Miller', role: 'Waiter', email: 'david@example.com', phone: '123-456-7893', hireDate: new Date('2023-08-01'), walletBalance: 75.00, hourlyRate: 12 },
  { id: 'EMP-05', name: 'Eve Davis', role: 'Delivery', email: 'eve@example.com', phone: '123-456-7894', hireDate: new Date('2023-09-15'), walletBalance: 60.50, hourlyRate: 14 },
];

const initialMockOrders: Order[] = [
  { id: "ORD-001", orderId: "1", token: "ABT45E", customerName: "John Doe", items: [{ menuItem: initialMockMenuItems[0], quantity: 1, note: "extra spicy" }, { menuItem: initialMockMenuItems[3], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 520, tableId: 'T-02', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-03", employeeName: "Charlie Brown", employeeRole: "Cashier" },
  { id: "ORD-002", orderId: "2", token: "G3R2G2", customerName: "Jane Smith", items: [{ menuItem: initialMockMenuItems[1], quantity: 2 }], status: "New", createdAt: new Date(), total: 520, paymentStatus: 'Unpaid', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown", employeeRole: "Cashier" },
];

const initialMockCustomers: Customer[] = [
  { id: "CUST-01", name: "Liam Smith", email: "liam.smith@email.com", phone: "202-555-0182", joinDate: new Date("2023-01-15"), walletBalance: 50.00 },
  { id: "CUST-02", name: "Olivia Johnson", email: "olivia.johnson@email.com", phone: "202-555-0147", joinDate: new Date("2023-02-20"), walletBalance: 25.50 },
];

const initialMockInventory: InventoryItem[] = [
  { id: "INV-01", name: "Pizza Dough", stock: 50, capacity: 100, unit: "units", lowStockThreshold: 20 },
  { id: "INV-02", name: "Tomato Sauce", stock: 40, capacity: 80, unit: "liters", lowStockThreshold: 15 },
  { id: "INV-03", name: "Mozzarella Cheese", stock: 30, capacity: 60, unit: "kg", lowStockThreshold: 10 },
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
    { id: 'k2', name: 'Pizza Oven', description: 'Handles all pizza orders.' },
    { id: 'k3', name: 'Grill & Fryer', description: 'Dedicated to grilled and fried items.' },
];

const initialMockModifierGroups: ModifierGroup[] = [
    { id: 'mod-1', name: 'Burger Extras', options: [{ name: 'Extra Cheese', price: 0.50 }, { name: 'Bacon', price: 1.00 }] },
    { id: 'mod-2', name: 'Pizza Toppings', options: [{ name: 'Pepperoni', price: 1.50 }, { name: 'Mushrooms', price: 0.75 }] }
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
    modifierGroups: ModifierGroup[];
    lastOrderDate: string;
    dailyOrderCount: number;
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
      modifierGroups: initialMockModifierGroups,
      lastOrderDate: new Date().toISOString().split('T')[0],
      dailyOrderCount: 0,
    };
  }

  const savedData = localStorage.getItem(APP_DATA_KEY);
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData);
      // Dates need to be re-hydrated
      if (parsedData.orders) parsedData.orders.forEach((o: Order) => o.createdAt = new Date(o.createdAt));
      if (parsedData.employees) parsedData.employees.forEach((e: Employee) => e.hireDate = new Date(e.hireDate));
      if (parsedData.customers) parsedData.customers.forEach((c: Customer) => c.joinDate = new Date(c.joinDate));
      if (parsedData.transactions) parsedData.transactions.forEach((t: Transaction) => t.date = new Date(t.date));
      // Ensure all keys from initial data are present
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
        modifierGroups: initialMockModifierGroups,
        lastOrderDate: new Date().toISOString().split('T')[0],
        dailyOrderCount: 0,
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
    modifierGroups: initialMockModifierGroups,
    lastOrderDate: new Date().toISOString().split('T')[0],
    dailyOrderCount: 0,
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
  const [modifierGroups, setModifierGroupsState] = useState<ModifierGroup[]>(() => isClient ? getInitialData().modifierGroups : initialMockModifierGroups);
  const [lastOrderDate, setLastOrderDateState] = useState<string>(() => isClient ? getInitialData().lastOrderDate : new Date().toISOString().split('T')[0]);
  const [dailyOrderCount, setDailyOrderCountState] = useState<number>(() => isClient ? getInitialData().dailyOrderCount : 0);

  const saveData = useCallback((data: AppData) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(APP_DATA_KEY, JSON.stringify(data));
    }
  }, []);

  const getNextOrderId = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    let nextId;

    if (today === lastOrderDate) {
        nextId = dailyOrderCount + 1;
    } else {
        nextId = 1;
    }
    
    setDailyOrderCountState(nextId);
    setLastOrderDateState(today);
    
    // Persist immediately
     if (isClient) {
        const fullData = getInitialData();
        const updatedData = { ...fullData, dailyOrderCount: nextId, lastOrderDate: today };
        saveData(updatedData);
    }

    return nextId;
  }, [dailyOrderCount, lastOrderDate, isClient, saveData]);

  const createSetter = <T,>(
      setState: React.Dispatch<React.SetStateAction<T>>,
      key: keyof AppData
  ) => useCallback((newValue: T | ((prev: T) => T)) => {
      setState(prev => {
          const valueToSet = typeof newValue === 'function' 
              ? (newValue as (prev: T) => T)(prev) 
              : newValue;
          
          if (isClient) {
              const fullData = getInitialData();
              const updatedData = { ...fullData, [key]: valueToSet };
              saveData(updatedData);
          }
          return valueToSet;
      });
  }, [isClient, saveData]);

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
        setModifierGroupsState(data.modifierGroups);
        setLastOrderDateState(data.lastOrderDate);
        setDailyOrderCountState(data.dailyOrderCount);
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
    modifierGroups, setModifierGroups: createSetter(setModifierGroupsState, 'modifierGroups'),
    getNextOrderId,
  };
}

  
