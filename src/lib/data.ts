
import type { MenuItem, Order, Employee, InventoryItem, Table, Customer, MenuItemVariation } from "@/types";

export const menuItems: MenuItem[] = [
  // Shawarmas
  { id: "sh-1", name: "Chicken Shawarma", category: "Shawarma", price: 200, imageUrl: "https://picsum.photos/seed/shawarma1/200/200", imageHint: "chicken shawarma", kitchenId: "k3" },
  { id: "sh-2", name: "Chicken Shawarma (L)", category: "Shawarma", price: 260, imageUrl: "https://picsum.photos/seed/shawarma2/200/200", imageHint: "large shawarma", kitchenId: "k3" },
  { id: "sh-3", name: "Chicken Cheese Shawarma", category: "Shawarma", price: 260, imageUrl: "https://picsum.photos/seed/shawarma3/200/200", imageHint: "cheese shawarma", kitchenId: "k3" },
  { id: "sh-4", name: "Zinger Shawarma", category: "Shawarma", price: 260, imageUrl: "https://picsum.photos/seed/shawarma4/200/200", imageHint: "zinger shawarma", kitchenId: "k3" },
  { id: "sh-5", name: "Zinger Cheese Shawarma", category: "Shawarma", price: 310, imageUrl: "https://picsum.photos/seed/shawarma5/200/200", imageHint: "zinger shawarma", kitchenId: "k3" },
  { id: "sh-6", name: "Grill Shawarma", category: "Shawarma", price: 290, imageUrl: "https://picsum.photos/seed/shawarma6/200/200", imageHint: "grill shawarma", kitchenId: "k3" },
  { id: "sh-7", name: "Arabian Shawarma", category: "Shawarma", price: 290, imageUrl: "https://picsum.photos/seed/shawarma7/200/200", imageHint: "arabian shawarma", kitchenId: "k3" },
  { id: "sh-8", name: "Vegetable Shawarma", category: "Shawarma", price: 210, imageUrl: "https://picsum.photos/seed/shawarma8/200/200", imageHint: "veggie shawarma", kitchenId: "k3" },
  { id: "sh-9", name: "Zinger Chicken Mix Shawarma", category: "Shawarma", price: 270, imageUrl: "https://picsum.photos/seed/shawarma9/200/200", imageHint: "mix shawarma", kitchenId: "k3" },
  { id: "sh-10", name: "Bar B. Q Shawarma", category: "Shawarma", price: 300, imageUrl: "https://picsum.photos/seed/shawarma10/200/200", imageHint: "bbq shawarma", kitchenId: "k3" },
  { id: "sh-11", name: "Malai Botti Shawarma", category: "Shawarma", price: 300, imageUrl: "https://picsum.photos/seed/shawarma11/200/200", imageHint: "malai shawarma", kitchenId: "k3" },
  { id: "sh-12", name: "Special Shawarma", category: "Shawarma", price: 340, imageUrl: "https://picsum.photos/seed/shawarma12/200/200", imageHint: "special shawarma", kitchenId: "k3" },

  // Parathas
  { id: "pa-1", name: "Chicken Paratha Roll", category: "Paratha", price: 290, imageUrl: "https://picsum.photos/seed/paratha1/200/200", imageHint: "paratha roll", kitchenId: "k1" },
  { id: "pa-2", name: "Chicken Cheese Paratha", category: "Paratha", price: 320, imageUrl: "https://picsum.photos/seed/paratha2/200/200", imageHint: "cheese paratha", kitchenId: "k1" },
  { id: "pa-3", name: "Chicken Achari Paratha", category: "Paratha", price: 300, imageUrl: "https://picsum.photos/seed/paratha3/200/200", imageHint: "achari paratha", kitchenId: "k1" },
  { id: "pa-4", name: "Zinger Paratha", category: "Paratha", price: 330, imageUrl: "https://picsum.photos/seed/paratha4/200/200", imageHint: "zinger paratha", kitchenId: "k1" },
  { id: "pa-5", name: "Cheese Zinger Paratha", category: "Paratha", price: 370, imageUrl: "https://picsum.photos/seed/paratha5/200/200", imageHint: "zinger paratha", kitchenId: "k1" },
  { id: "pa-6", name: "Vegetable Paratha", category: "Paratha", price: 270, imageUrl: "https://picsum.photos/seed/paratha6/200/200", imageHint: "veggie paratha", kitchenId: "k1" },
  { id: "pa-7", name: "Arabian Paratha", category: "Paratha", price: 370, imageUrl: "https://picsum.photos/seed/paratha7/200/200", imageHint: "arabian paratha", kitchenId: "k1" },
  { id: "pa-8", name: "Grill Paratha", category: "Paratha", price: 370, imageUrl: "https://picsum.photos/seed/paratha8/200/200", imageHint: "grill paratha", kitchenId: "k1" },
  { id: "pa-9", name: "Pizza Paratha", category: "Paratha", price: 560, imageUrl: "https://picsum.photos/seed/paratha9/200/200", imageHint: "pizza paratha", kitchenId: "k1" },
  { id: "pa-10", name: "Kabab Paratha", category: "Paratha", price: 380, imageUrl: "https://picsum.photos/seed/paratha10/200/200", imageHint: "kebab paratha", kitchenId: "k1" },

  // Burgers
  { id: "bu-1", name: "Zinger Burger", category: "Burgers", price: 320, imageUrl: "https://picsum.photos/seed/burger1/200/200", imageHint: "zinger burger", kitchenId: "k3" },
  { id: "bu-2", name: "Shami Burger", category: "Burgers", price: 160, imageUrl: "https://picsum.photos/seed/burger2/200/200", imageHint: "shami burger", kitchenId: "k3" },
  { id: "bu-3", name: "Zinger Cheese Burger", category: "Burgers", price: 370, imageUrl: "https://picsum.photos/seed/burger3/200/200", imageHint: "cheese burger", kitchenId: "k3" },
  { id: "bu-4", name: "Tower Burger", category: "Burgers", price: 480, imageUrl: "https://picsum.photos/seed/burger4/200/200", imageHint: "tower burger", kitchenId: "k3" },
  { id: "bu-5", name: "Mighty Burger", category: "Burgers", price: 480, imageUrl: "https://picsum.photos/seed/burger5/200/200", imageHint: "mighty burger", kitchenId: "k3" },
  { id: "bu-6", name: "Petty Burger", category: "Burgers", price: 270, imageUrl: "https://picsum.photos/seed/burger6/200/200", imageHint: "patty burger", kitchenId: "k3" },
  { id: "bu-7", name: "Petty Cheese Burger", category: "Burgers", price: 310, imageUrl: "https://picsum.photos/seed/burger7/200/200", imageHint: "cheese burger", kitchenId: "k3" },
  { id: "bu-8", name: "Chicken Burger", category: "Burgers", price: 260, imageUrl: "https://picsum.photos/seed/burger8/200/200", imageHint: "chicken burger", kitchenId: "k3" },
  { id: "bu-9", name: "Grill Burger", category: "Burgers", price: 370, imageUrl: "https://picsum.photos/seed/burger9/200/200", imageHint: "grill burger", kitchenId: "k3" },
  { id: "bu-10", name: "Pizza Burger", category: "Burgers", price: 420, imageUrl: "https://picsum.photos/seed/burger10/200/200", imageHint: "pizza burger", kitchenId: "k3" },
  { id: "bu-11", name: "Kabab Burger", category: "Burgers", price: 320, imageUrl: "https://picsum.photos/seed/burger11/200/200", imageHint: "kebab burger", kitchenId: "k3" },
  { id: "bu-12", name: "Doube Andda Burger", category: "Burgers", price: 210, imageUrl: "https://picsum.photos/seed/burger12/200/200", imageHint: "egg burger", kitchenId: "k3" },

  // Chicken Soup
  { id: "cs-1", name: "Chicken Soup", category: "Soups", price: 120, imageUrl: "https://picsum.photos/seed/soup1/200/200", imageHint: "chicken soup", kitchenId: "k1" },

  // Chicken Frieds
  { id: "cf-1", name: "1 Piece Chicken (S)", category: "Fried Chicken", price: 230, imageUrl: "https://picsum.photos/seed/fried1/200/200", imageHint: "fried chicken", kitchenId: "k3" },
  { id: "cf-2", name: "1 Piece Chicken (L)", category: "Fried Chicken", price: 270, imageUrl: "https://picsum.photos/seed/fried2/200/200", imageHint: "fried chicken", kitchenId: "k3" },
  { id: "cf-3", name: "5 Piece Hot Wings", category: "Fried Chicken", price: 380, imageUrl: "https://picsum.photos/seed/wings1/200/200", imageHint: "hot wings", kitchenId: "k3" },
  { id: "cf-4", name: "10 Piece Hot Wings", category: "Fried Chicken", price: 700, imageUrl: "https://picsum.photos/seed/wings2/200/200", imageHint: "hot wings", kitchenId: "k3" },
  { id: "cf-5", name: "5 Pc Hot Shot", category: "Fried Chicken", price: 420, imageUrl: "https://picsum.photos/seed/hotshot1/200/200", imageHint: "chicken pieces", kitchenId: "k3" },
  { id: "cf-6", name: "10 Pc Hot Shot", category: "Fried Chicken", price: 800, imageUrl: "https://picsum.photos/seed/hotshot2/200/200", imageHint: "chicken pieces", kitchenId: "k3" },
  { id: "cf-7", name: "5 Piece Nuggets", category: "Fried Chicken", price: 300, imageUrl: "https://picsum.photos/seed/nuggets1/200/200", imageHint: "chicken nuggets", kitchenId: "k3" },
  { id: "cf-8", name: "10 Piece Nuggets", category: "Fried Chicken", price: 480, imageUrl: "https://picsum.photos/seed/nuggets2/200/200", imageHint: "chicken nuggets", kitchenId: "k3" },
  { id: "cf-9", name: "5 Piece Oven Backed Wings", category: "Fried Chicken", price: 400, imageUrl: "https://picsum.photos/seed/bakedwings1/200/200", imageHint: "baked wings", kitchenId: "k3" },
  { id: "cf-10", name: "10 Piece Oven Backed Wings", category: "Fried Chicken", price: 700, imageUrl: "https://picsum.photos/seed/bakedwings2/200/200", imageHint: "baked wings", kitchenId: "k3" },

  // Platters
  { id: "pl-1", name: "Shawarma Platter (Half)", category: "Platters", price: 400, imageUrl: "https://picsum.photos/seed/platter1/200/200", imageHint: "shawarma platter", kitchenId: "k1" },
  { id: "pl-2", name: "Shawarma Platter (Full)", category: "Platters", price: 800, imageUrl: "https://picsum.photos/seed/platter2/200/200", imageHint: "shawarma platter", kitchenId: "k1" },
  { id: "pl-3", name: "Grill Platter Shawarma", category: "Platters", price: 610, imageUrl: "https://picsum.photos/seed/platter3/200/200", imageHint: "grill platter", kitchenId: "k1" },
  { id: "pl-4", name: "Arabian Platter Shawarma", category: "Platters", price: 610, imageUrl: "https://picsum.photos/seed/platter4/200/200", imageHint: "arabian platter", kitchenId: "k1" },
  { id: "pl-5", name: "Single Platter", category: "Platters", price: 300, imageUrl: "https://picsum.photos/seed/platter5/200/200", imageHint: "single platter", kitchenId: "k1" },
  { id: "pl-6", name: "Paratha Platter", category: "Platters", price: 540, imageUrl: "https://picsum.photos/seed/platter6/200/200", imageHint: "paratha platter", kitchenId: "k1" },
  { id: "pl-7", name: "Grill Paratha Platter", category: "Platters", price: 740, imageUrl: "https://picsum.photos/seed/platter7/200/200", imageHint: "grill platter", kitchenId: "k1" },
  { id: "pl-8", name: "Arabian Paratha Platter", category: "Platters", price: 740, imageUrl: "https://picsum.photos/seed/platter8/200/200", imageHint: "arabian platter", kitchenId: "k1" },

  // Pasta
  { id: "pasta-1", name: "Crispy Pasta", category: "Pasta", price: 0, imageUrl: "https://picsum.photos/seed/pasta1/200/200", imageHint: "crispy pasta", kitchenId: "k1", variations: [{ name: "Half", price: 490 }, { name: "Full", price: 640 }] },
  { id: "pasta-2", name: "Creamy Pasta", category: "Pasta", price: 0, imageUrl: "https://picsum.photos/seed/pasta2/200/200", imageHint: "creamy pasta", kitchenId: "k1", variations: [{ name: "Half", price: 490 }, { name: "Full", price: 640 }] },
  { id: "pasta-3", name: "Chicken Macroni Pasta", category: "Pasta", price: 0, imageUrl: "https://picsum.photos/seed/pasta3/200/200", imageHint: "macaroni pasta", kitchenId: "k1", variations: [{ name: "Half", price: 490 }, { name: "Full", price: 640 }] },
];

export const employees: Employee[] = [
  { id: "EMP-01", name: "Alice Johnson", role: "Manager", email: "alice@example.com", phone: "123-456-7890", hireDate: new Date("2022-01-15"), walletBalance: 150.75 },
  { id: "EMP-02", name: "Bob Williams", role: "Chef", email: "bob@example.com", phone: "123-456-7891", hireDate: new Date("2022-03-20"), walletBalance: 200.00 },
  { id: "EMP-03", name: "Charlie Brown", role: "Cashier", email: "charlie@example.com", phone: "123-456-7892", hireDate: new Date("2023-05-10"), walletBalance: 50.25 },
  { id: "EMP-04", name: "Diana Miller", role: "Delivery", email: "diana@example.com", phone: "123-456-7893", hireDate: new Date("2023-08-01"), walletBalance: 75.50 },
  { id: "EMP-05", name: "Ethan Green", role: "Waiter", email: "ethan@example.com", phone: "123-456-7894", hireDate: new Date("2023-09-15"), walletBalance: 120.00 },
];

export const orders: Order[] = [
  { id: "ORD-001", token: "ABT45E", customerName: "John Doe", items: [{ menuItem: menuItems[0], quantity: 1, note: "extra spicy" }, { menuItem: menuItems[3], quantity: 1 }, { menuItem: menuItems[5], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 15.97, tableId: 'T-02', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-002", token: "G3R2G2", customerName: "Jane Smith", items: [{ menuItem: menuItems[1], quantity: 2 }], status: "New", createdAt: new Date(), total: 23.98, paymentStatus: 'Unpaid', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-003", token: "H12F5G", customerName: "Peter Jones", items: [{ menuItem: menuItems[2], quantity: 1 }, { menuItem: menuItems[4], quantity: 1, note: "no onions" }], status: "Ready", createdAt: new Date(), total: 15.98, paymentStatus: 'Paid', orderType: 'Dine In', employeeId: "EMP-05", employeeName: "Ethan Green" },
  { id: "ORD-004", token: "9KFL32", customerName: "Mary Johnson", items: [{ menuItem: menuItems[7], quantity: 1 }], status: "Delivered", createdAt: new Date(Date.now() - 1000 * 60 * 30), total: 5.99, paymentStatus: 'Paid', orderType: 'Delivery', employeeId: "EMP-04", employeeName: "Diana Miller" },
  { id: "ORD-005", token: "P2O5T1", customerName: "Chris Lee", items: [{ menuItem: menuItems[0], quantity: 1 }, { menuItem: menuItems[4], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 14.98, tableId: 'T-06', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-05", employeeName: "Ethan Green" },
  { id: "ORD-006", token: "L5F2H7", customerName: "Patricia Brown", items: [{ menuItem: menuItems[6], quantity: 2 }, { menuItem: menuItems[3], quantity: 2 }], status: "Cancelled", createdAt: new Date(), total: 12.96, paymentStatus: 'Cancelled', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown" },
];

export const customers: Customer[] = [
  { id: "CUST-01", name: "Liam Smith", email: "liam.smith@email.com", phone: "202-555-0182", joinDate: new Date("2023-01-15"), walletBalance: 50.00 },
  { id: "CUST-02", name: "Olivia Johnson", email: "olivia.johnson@email.com", phone: "202-555-0147", joinDate: new Date("2023-02-20"), walletBalance: 25.50 },
  { id: "CUST-03", name: "Noah Williams", email: "noah.williams@email.com", phone: "202-555-0123", joinDate: new Date("2023-03-10"), walletBalance: 100.00 },
  { id: "CUST-04", name: "Emma Brown", email: "emma.brown@email.com", phone: "202-555-0199", joinDate: new Date("2023-04-05"), walletBalance: 0.00 },
  { id: "CUST-05", name: "Oliver Jones", email: "oliver.jones@email.com", phone: "202-555-0111", joinDate: new Date("2023-05-21"), walletBalance: 75.25 },
];

export const inventory: InventoryItem[] = [
  { id: "INV-01", name: "Pizza Dough", stock: 50, capacity: 100, unit: "units" },
  { id: "INV-02", name: "Tomato Sauce", stock: 40, capacity: 80, unit: "liters" },
  { id: "INV-03", name: "Mozzarella Cheese", stock: 30, capacity: 60, unit: "kg" },
  { id: "INV-04", name: "Pepperoni", stock: 20, capacity: 40, unit: "kg" },
  { id: "INV-05", name: "Burger Buns", stock: 80, capacity: 200, unit: "units" },
  { id: "INV-06", name: "Beef Patties", stock: 50, capacity: 150, unit: "units" },
  { id: "INV-07", name: "Chicken Patties", stock: 60, capacity: 150, unit: "units" },
  { id: "INV-08", name: "Lettuce", stock: 15, capacity: 30, unit: "kg" },
  { id: "INV-09", name: "Tomatoes", stock: 25, capacity: 50, unit: "kg" },
  { id: "INV-10", name: "Onions", stock: 20, capacity: 40, unit: "kg" },
  { id: "INV-11", name: "Potatoes", stock: 80, capacity: 200, unit: "kg" },
  { id: "INV-12", name: "Chicken Wings", stock: 100, capacity: 300, unit: "units" },
  { id: "INV-13", name: "Cola Syrup", stock: 25, capacity: 50, unit: "liters" },
  { id: "INV-14", name: "Diet Cola Syrup", stock: 20, capacity: 50, unit: "liters" },
  { id: "INV-15", name: "Flour", stock: 50, capacity: 100, unit: "kg" },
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
        { name: "Bacon Cheeseburger", sales: 380, fill: "hsl(var(--chart-3))" },
        { name: 'Cola', sales: 550, fill: "hsl(var(--chart-4))" },
        { name: 'Onion Rings', sales: 280, fill: "hsl(var(--chart-5))" },
    ]
}
