

export type RecipeItem = {
  inventoryItemId: string; // Corresponds to InventoryItem['id']
  quantity: number; // Quantity of the inventory item used
};

export type MenuItemVariation = {
  name: string;
  price: number;
  recipe?: RecipeItem[];
};

export type MenuItem = {
  id: string;
  name: string;
  category: "Burgers" | "Sides" | "Drinks" | "Desserts" | "Pizza" | "Wraps" | "Sandwich" | "Shakes" | "Deals" | "Fries" | "Milk Shake" | "Shawarma" | "Paratha" | "Soups" | "Fried Chicken" | "Platters" | "Pasta";
  price: number;
  imageUrl: string;
  imageHint: string;
  preparationTime?: number; // in minutes
  variations?: MenuItemVariation[];
  kitchenId?: string;
  modifierGroupIds?: string[];
  recipe?: RecipeItem[];
};

export type OrderItem = {
  menuItem: MenuItem;
  quantity: number;
  note?: string;
};

export type Order = {
  id: string;
  orderId?: string;
  token: string;
  customerName: string;
  items: OrderItem[];
  status: "New" | "In Progress" | "Ready" | "Served" | "Delivered" | "Cancelled";
  paymentStatus: "Paid" | "Unpaid" | "Cancelled";
  createdAt: Date;
  total: number;
  tableId?: string;
  orderType: 'Dine In' | 'Take Away' | 'Delivery';
  employeeId?: string;
  employeeName?: string;
  employeeRole?: Employee['role'];
};

export type Employee = {
  id: string;
  name: string;
  role: "Manager" | "Chef" | "Cashier" | "Delivery" | "Waiter";
  email: string;
  phone: string;
  hireDate: Date;
  walletBalance: number;
  hourlyRate: number;
  salary?: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: Date;
  walletBalance: number;
};

export type InventoryItem = {
  id: string;
  name: string;
  stock: number;
  capacity: number;
  unit: "units" | "kg" | "liters";
  categoryId?: string;
  lowStockThreshold?: number;
};

export type Table = {
    id: string;
    name:string;
    area: string;
    capacity: number;
    status: 'Available' | 'Occupied' | 'Reserved';
};

export type Transaction = {
    id: string;
    type: 'deposit' | 'withdrawal' | 'payment';
    amount: number;
    date: Date;
    status: 'Completed' | 'Pending' | 'Failed';
};

// Types for data managed by app-data.ts
export type InventoryCategory = {
    id: string;
    name: string;
    description: string;
};

export type InventoryUnit = {
    id: string;
    name: string;
    abbreviation: string;
};

export type Floor = {
    id: string;
    name: string;
};

export type Kitchen = {
  id: string;
  name: string;
  description: string;
};

export type ModifierOption = {
  name: string;
  price: number;
};

export type ModifierGroup = {
  id: string;
  name: string;
  options: ModifierOption[];
};

export type AttendanceRecord = {
  id: number;
  employeeId: string;
  employeeName: string;
  time: Date;
  status: 'Clocked In' | 'Clocked Out';
  method: 'Biometric' | 'Fingerprint';
};

export type GeneralSettings = {
    restaurantName: string;
    address: string;
    phone: string;
    logoUrl: string;
    onlineOrdering: boolean;
};

export type Location = {
    id: string;
    name: string;
    description: string;
};

export type InventoryTransfer = {
    id: string;
    inventoryItemId: string;
    quantity: number;
    fromLocationId: string;
    toLocationId: string;
    date: Date;
};
  
