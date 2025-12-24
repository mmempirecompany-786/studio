import type { MenuItem, Order, Employee, InventoryItem, Table } from "@/types";

export const menuItems: MenuItem[] = [
  { id: "1", name: "Classic Burger", category: "Burgers", price: 9.99, imageUrl: "https://picsum.photos/seed/burger1/200/200", imageHint: "classic burger" },
  { id: "2", name: "Bacon Cheeseburger", category: "Burgers", price: 11.99, imageUrl: "https://picsum.photos/seed/burger2/200/200", imageHint: "bacon burger" },
  { id: "3", name: "Veggie Burger", category: "Burgers", price: 10.99, imageUrl: "https://picsum.photos/seed/burger3/200/200", imageHint: "veggie burger" },
  { id: "4", name: "French Fries", category: "Sides", price: 3.99, imageUrl: "https://picsum.photos/seed/fries1/200/200", imageHint: "french fries" },
  { id: "5", name: "Onion Rings", category: "Sides", price: 4.99, imageUrl: "https://picsum.photos/seed/rings1/200/200", imageHint: "onion rings" },
  { id: "6", name: "Cola", category: "Drinks", price: 1.99, imageUrl: "https://picsum.photos/seed/soda1/200/200", imageHint: "soda can" },
  { id: "7", name: "Lemonade", category: "Drinks", price: 2.49, imageUrl: "https://picsum.photos/seed/lemonade1/200/200", imageHint: "lemonade" },
  { id: "8", name: "Chocolate Shake", category: "Shakes", price: 5.99, imageUrl: "https://picsum.photos/seed/shake1/200/200", imageHint: "chocolate milkshake" },
  { id: "9", name: "Chicken Tikka Pizza", category: "Pizza", price: 14.99, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "chicken pizza" },
  { id: "10", name: "Pepperoni Pizza", category: "Pizza", price: 13.99, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "pepperoni pizza" },
  { id: "11", name: "Crunch Wrap", category: "Wraps", price: 8.99, imageUrl: "https://picsum.photos/seed/wrap1/200/200", imageHint: "crunch wrap" },
  { id: "12", name: "AMPF Special Sandwich", category: "Sandwiches", price: 12.99, imageUrl: "https://picsum.photos/seed/sandwich1/200/200", imageHint: "specialty sandwich" },
  { id: "13", name: "Strawberry Shake", category: "Shakes", price: 5.99, imageUrl: "https://picsum.photos/seed/shake2/200/200", imageHint: "strawberry milkshake" },
  { id: "14", name: "Vanilla Shake", category: "Shakes", price: 5.99, imageUrl: "https://picsum.photos/seed/shake3/200/200", imageHint: "vanilla milkshake" },
  { id: "15", name: "Deal 1", category: "Deals", price: 15.99, imageUrl: "https://picsum.photos/seed/deal1/200/200", imageHint: "food deal" },
  { id: "16", name: "Deal 2", category: "Deals", price: 18.99, imageUrl: "https://picsum.photos/seed/deal2/200/200", imageHint: "food deal" },
  { id: "17", name: "Deal 3", category: "Deals", price: 21.99, imageUrl: "https://picsum.photos/seed/deal3/200/200", imageHint: "food deal" },
  { id: "18", name: "Deal 4", category: "Deals", price: 12.99, imageUrl: "https://picsum.photos/seed/deal4/200/200", imageHint: "food deal" },
  { id: "19", name: "Deal 5", category: "Deals", price: 25.99, imageUrl: "https://picsum.photos/seed/deal5/200/200", imageHint: "food deal" },
  { id: "20", name: "Deal 6", category: "Deals", price: 19.99, imageUrl: "https://picsum.photos/seed/deal6/200/200", imageHint: "food deal" },
  { id: "21", name: "Deal 7", category: "Deals", price: 29.99, imageUrl: "https://picsum.photos/seed/deal7/200/200", imageHint: "food deal" },
  { id: "22", name: "Deal 8", category: "Deals", price: 32.99, imageUrl: "https://picsum.photos/seed/deal8/200/200", imageHint: "food deal" },
  { id: "23", name: "Deal 9", category: "Deals", price: 28.99, imageUrl: "https://picsum.photos/seed/deal9/200/200", imageHint: "food deal" },
  { id: "24", name: "Deal 10", category: "Deals", price: 35.99, imageUrl: "https://picsum.photos/seed/deal10/200/200", imageHint: "food deal" },
  { id: "25", name: "Deal 11", category: "Deals", price: 40.99, imageUrl: "https://picsum.photos/seed/deal11/200/200", imageHint: "food deal" },
  { id: "26", name: "Deal 12", category: "Deals", price: 14.99, imageUrl: "https://picsum.photos/seed/deal12/200/200", imageHint: "food deal" },
  { id: "27", name: "Deal 13", category: "Deals", price: 22.99, imageUrl: "https://picsum.photos/seed/deal13/200/200", imageHint: "food deal" },
  { id: "28", name: "Deal 14", category: "Deals", price: 24.99, imageUrl: "https://picsum.photos/seed/deal14/200/200", imageHint: "food deal" },
  { id: "29", name: "Deal 15", category: "Deals", price: 27.99, imageUrl: "https://picsum.photos/seed/deal15/200/200", imageHint: "food deal" },
  { id: "30", name: "Deal 16", category: "Deals", price: 30.99, imageUrl: "https://picsum.photos/seed/deal16/200/200", imageHint: "food deal" },
  { id: "31", name: "Deal 17", category: "Deals", price: 38.99, imageUrl: "https://picsum.photos/seed/deal17/200/200", imageHint: "food deal" },
];

export const orders: Order[] = [
  { id: "ORD-001", customerName: "John Doe", items: [{ menuItem: menuItems[0], quantity: 1 }, { menuItem: menuItems[3], quantity: 1 }, { menuItem: menuItems[5], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 15.97, tableId: 'T-02' },
  { id: "ORD-002", customerName: "Jane Smith", items: [{ menuItem: menuItems[1], quantity: 2 }], status: "New", createdAt: new Date(), total: 23.98 },
  { id: "ORD-003", customerName: "Peter Jones", items: [{ menuItem: menuItems[2], quantity: 1 }, { menuItem: menuItems[4], quantity: 1 }], status: "Ready", createdAt: new Date(), total: 15.98 },
  { id: "ORD-004", customerName: "Mary Johnson", items: [{ menuItem: menuItems[7], quantity: 1 }], status: "Delivered", createdAt: new Date(Date.now() - 1000 * 60 * 30), total: 5.99 },
  { id: "ORD-005", customerName: "Chris Lee", items: [{ menuItem: menuItems[0], quantity: 1 }, { menuItem: menuItems[4], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 14.98, tableId: 'T-06' },
  { id: "ORD-006", customerName: "Patricia Brown", items: [{ menuItem: menuItems[6], quantity: 2 }, { menuItem: menuItems[3], quantity: 2 }], status: "New", createdAt: new Date(), total: 12.96 },
];

export const employees: Employee[] = [
  { id: "EMP-01", name: "Alice Johnson", role: "Manager", email: "alice@example.com", phone: "123-456-7890", hireDate: new Date("2022-01-15") },
  { id: "EMP-02", name: "Bob Williams", role: "Chef", email: "bob@example.com", phone: "123-456-7891", hireDate: new Date("2022-03-20") },
  { id: "EMP-03", name: "Charlie Brown", role: "Cashier", email: "charlie@example.com", phone: "123-456-7892", hireDate: new Date("2023-05-10") },
  { id: "EMP-04", name: "Diana Miller", role: "Delivery", email: "diana@example.com", phone: "123-456-7893", hireDate: new Date("2023-08-01") },
  { id: "EMP-05", name: "Ethan Green", role: "Waiter", email: "ethan@example.com", phone: "123-456-7894", hireDate: new Date("2023-09-15") },
];

export const inventory: InventoryItem[] = [
  { id: "INV-01", name: "Burger Buns", stock: 80, capacity: 200, unit: "units" },
  { id: "INV-02", name: "Beef Patties", stock: 50, capacity: 150, unit: "units" },
  { id: "INV-03", name: "Veggie Patties", stock: 25, capacity: 100, unit: "units" },
  { id: "INV-04", name: "Potatoes", stock: 30, capacity: 100, unit: "kg" },
  { id: "INV-05", name: "Cola Syrup", stock: 15, capacity: 50, unit: "liters" },
  { id: "INV-06", name: "Cheese Slices", stock: 120, capacity: 400, unit: "units" },
  { id: "INV-07", name: "Lettuce", stock: 10, capacity: 20, unit: "kg" },
];

export const tables: Table[] = [
    { id: 'T-01', name: 'Table 1', area: 'Main Dining Room', capacity: 4, status: 'Available' },
    { id: 'T-02', name: 'Table 2', area: 'Main Dining Room', capacity: 4, status: 'Occupied' },
    { id: 'T-03', name: 'Table 3', area: 'Main Dining Room', capacity: 2, status: 'Available' },
    { id: 'T-04', name: 'Patio 1', area: 'Patio', capacity: 6, status: 'Available' },
    { id: "T-05", name: "Patio 2", area: "Patio", capacity: 4, status: "Reserved" },
    { id: "T-06", name: "Bar Stool 1", area: "Bar", capacity: 1, status: "Occupied" },
];

export const salesData = {
    weeklySales: [
        { name: 'Mon', revenue: 2200 },
        { name: 'Tue', revenue: 1900 },
        { name: 'Wed', revenue: 2500 },
        { name: 'Thu', revenue: 2300 },
        { name: 'Fri', revenue: 3100 },
        { name: 'Sat', revenue: 3800 },
        { name: 'Sun', revenue: 3500 },
    ],
    popularItems: [
        { name: 'Classic Burger', sales: 450, fill: "hsl(var(--chart-1))" },
        { name: 'French Fries', sales: 620, fill: "hsl(var(--chart-2))" },
        { name: 'Bacon Cheeseburger', sales: 380, fill: "hsl(var(--chart-3))" },
        { name: 'Cola', sales: 550, fill: "hsl(var(--chart-4))" },
        { name: 'Onion Rings', sales: 280, fill: "hsl(var(--chart-5))" },
    ]
}
