import type { MenuItem, Order, Employee, InventoryItem, Table, Customer, MenuItemVariation } from "@/types";

export const menuItems: MenuItem[] = [
  // Pizzas
  { id: "pizza-1", name: "Chicken Tikka Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "chicken pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-2", name: "Chicken Fajita Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "fajita pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-3", name: "Hot and Spicy Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza3/200/200", imageHint: "spicy pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-4", name: "Crispy Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza4/200/200", imageHint: "crispy pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-5", name: "Punjabi Chicken Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza5/200/200", imageHint: "punjabi pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-6", name: "Bar B. Q Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza6/200/200", imageHint: "bbq pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-7", name: "Cheese Lover Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza7/200/200", imageHint: "cheese pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  { id: "pizza-8", name: "Vegetable Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza8/200/200", imageHint: "vegetable pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 520 },
    { name: "Medium", price: 840 },
    { name: "Large", price: 1190 },
    { name: "XL", price: 1790 },
  ]},
  
  // AMPF Special Pizzas
  { id: "pizza-sp1", name: "AMPF Special Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp1/200/200", imageHint: "specialty pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp2", name: "Kabab Crust Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp2/200/200", imageHint: "kebab pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp3", name: "Cheese Crust Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp3/200/200", imageHint: "cheese crust", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp4", name: "Malai Botti Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp4/200/200", imageHint: "malai boti", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp5", name: "Crown Crust Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp5/200/200", imageHint: "crown pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp6", name: "Seekh Kabab Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp6/200/200", imageHint: "seekh kebab", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp7", name: "Bon Fire Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp7/200/200", imageHint: "bonfire pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},
  { id: "pizza-sp8", name: "Lazania Pizza", category: "Pizza", price: 0, imageUrl: "https://picsum.photos/seed/pizza-sp8/200/200", imageHint: "lasagna pizza", kitchenId: "k1", variations: [
    { name: "Small", price: 650 },
    { name: "Medium", price: 1090 },
    { name: "Large", price: 1450 },
    { name: "XL", price: 2190 },
  ]},

  // Other Pizza Section Items
  { id: "chicken-cheese-stick", name: "Chicken Cheese Stick", category: "Pizza", price: 540, imageUrl: "https://picsum.photos/seed/ccstick/200/200", imageHint: "cheese stick", kitchenId: "k1" },
  { id: "spin-roll", name: "Spin Roll", category: "Pizza", price: 540, imageUrl: "https://picsum.photos/seed/spinroll/200/200", imageHint: "spin roll", kitchenId: "k1" },
  
  // Wraps
  { id: "wrap-1", name: "Chicken Wrap", category: "Wraps", price: 270, imageUrl: "https://picsum.photos/seed/wrap1/200/200", imageHint: "chicken wrap", kitchenId: "k3" },
  { id: "wrap-2", name: "Crunch Wrap", category: "Wraps", price: 320, imageUrl: "https://picsum.photos/seed/wrap2/200/200", imageHint: "crunch wrap", kitchenId: "k3" },
  { id: "wrap-3", name: "Special Wrap", category: "Wraps", price: 370, imageUrl: "https://picsum.photos/seed/wrap3/200/200", imageHint: "special wrap", kitchenId: "k3" },
  { id: "wrap-4", name: "Grill Wrap", category: "Wraps", price: 370, imageUrl: "https://picsum.photos/seed/wrap4/200/200", imageHint: "grill wrap", kitchenId: "k3" },
  { id: "wrap-5", name: "Arabian Wrap", category: "Wraps", price: 370, imageUrl: "https://picsum.photos/seed/wrap5/200/200", imageHint: "arabian wrap", kitchenId: "k3" },
  
  // Sandwiches
  { id: "sandwich-1", name: "AMPF Special Sandwich", category: "Sandwich", price: 470, imageUrl: "https://picsum.photos/seed/sandwich1/200/200", imageHint: "specialty sandwich", kitchenId: "k1" },
  { id: "sandwich-2", name: "Chicken Cheese Sandwich", category: "Sandwich", price: 420, imageUrl: "https://picsum.photos/seed/sandwich2/200/200", imageHint: "cheese sandwich", kitchenId: "k1" },
  { id: "sandwich-3", name: "Pari Pari Sandwich", category: "Sandwich", price: 470, imageUrl: "https://picsum.photos/seed/sandwich3/200/200", imageHint: "pari pari", kitchenId: "k1" },
  { id: "sandwich-4", name: "Club Sandwich", category: "Sandwich", price: 420, imageUrl: "https://picsum.photos/seed/sandwich4/200/200", imageHint: "club sandwich", kitchenId: "k1" },
  { id: "sandwich-5", name: "Vegitable Sandwich", category: "Sandwich", price: 370, imageUrl: "https://picsum.photos/seed/sandwich5/200/200", imageHint: "veggie sandwich", kitchenId: "k1" },
  { id: "sandwich-6", name: "Grill Sandwich", category: "Sandwich", price: 470, imageUrl: "https://picsum.photos/seed/sandwich6/200/200", imageHint: "grill sandwich", kitchenId: "k3" },

  // Fries
  { id: "fries-1", name: "Fries", category: "Fries", price: 0, imageUrl: "https://picsum.photos/seed/fries1/200/200", imageHint: "french fries", kitchenId: "k3", variations: [
    { name: "Small", price: 150 },
    { name: "Medium", price: 290 },
    { name: "Large", price: 440 },
  ]},
  { id: "fries-2", name: "Salty Fries", category: "Fries", price: 0, imageUrl: "https://picsum.photos/seed/fries4/200/200", imageHint: "salty fries", kitchenId: "k3", variations: [
      { name: "Small", price: 150 },
      { name: "Medium", price: 290 },
      { name: "Large", price: 440 },
  ]},
  { id: "fries-3", name: "Loaded Fries", category: "Fries", price: 440, imageUrl: "https://picsum.photos/seed/fries7/200/200", imageHint: "loaded fries", kitchenId: "k3" },

  // Desserts
  { id: "dessert-1", name: "Brownies", category: "Desserts", price: 360, imageUrl: "https://picsum.photos/seed/dessert1/200/200", imageHint: "brownie", kitchenId: "k1" },
  { id: "dessert-2", name: "Molten Lawa", category: "Desserts", price: 360, imageUrl: "https://picsum.photos/seed/dessert2/200/200", imageHint: "lava cake", kitchenId: "k1" },
  { id: "dessert-3", name: "Russian Salad", category: "Desserts", price: 250, imageUrl: "https://picsum.photos/seed/dessert3/200/200", imageHint: "fruit salad", kitchenId: "k1" },
  { id: "dessert-4", name: "Ice Cream (per scope)", category: "Desserts", price: 180, imageUrl: "https://picsum.photos/seed/dessert4/200/200", imageHint: "ice cream", kitchenId: "k2" },
  
  // Milk Shakes
  { id: "shake-1", name: "Mango Shake", category: "Milk Shake", price: 200, imageUrl: "https://picsum.photos/seed/shake1/200/200", imageHint: "mango shake", kitchenId: "k2" },
  { id: "shake-2", name: "Apple Shake", category: "Milk Shake", price: 180, imageUrl: "https://picsum.photos/seed/shake2/200/200", imageHint: "apple shake", kitchenId: "k2" },
  { id: "shake-3", name: "Banana Shake", category: "Milk Shake", price: 160, imageUrl: "https://picsum.photos/seed/shake3/200/200", imageHint: "banana shake", kitchenId: "k2" },
  { id: "shake-4", name: "Apple Banana Mix", category: "Milk Shake", price: 180, imageUrl: "https://picsum.photos/seed/shake4/200/200", imageHint: "fruit shake", kitchenId: "k2" },
  { id: "shake-5", name: "Strawberry Shake", category: "Milk Shake", price: 200, imageUrl: "https://picsum.photos/seed/shake5/200/200", imageHint: "strawberry shake", kitchenId: "k2" },
  { id: "shake-6", name: "Pineapple Milk Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake6/200/200", imageHint: "pineapple shake", kitchenId: "k2" },
  { id: "shake-7", name: "Mix Fruit Shake", category: "Milk Shake", price: 250, imageUrl: "https://picsum.photos/seed/shake7/200/200", imageHint: "fruit shake", kitchenId: "k2" },
  { id: "shake-8", name: "Ice Creame Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake8/200/200", imageHint: "ice cream shake", kitchenId: "k2" },
  { id: "shake-9", name: "Kulfa Khajoor Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake9/200/200", imageHint: "specialty shake", kitchenId: "k2" },
  { id: "shake-10", name: "Khajor Khoaya Milk Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake10/200/200", imageHint: "specialty shake", kitchenId: "k2" },
  { id: "shake-11", name: "Badam Milk Shake", category: "Milk Shake", price: 650, imageUrl: "https://picsum.photos/seed/shake11/200/200", imageHint: "almond shake", kitchenId: "k2" },

  // Deals
  { id: "deal-1", name: "Deal 1", category: "Deals", price: 3990, imageUrl: "https://picsum.photos/seed/deal1/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-2", name: "Deal 2", category: "Deals", price: 1190, imageUrl: "https://picsum.photos/seed/deal2/200/200", imageHint: "burger deal", kitchenId: "k3" },
  { id: "deal-3", name: "Deal 3", category: "Deals", price: 1250, imageUrl: "https://picsum.photos/seed/deal3/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-4", name: "Deal 4", category: "Deals", price: 1590, imageUrl: "https://picsum.photos/seed/deal4/200/200", imageHint: "burger deal", kitchenId: "k3" },
  { id: "deal-5", name: "Deal 5", category: "Deals", price: 1890, imageUrl: "https://picsum.photos/seed/deal5/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-6", name: "Deal 6", category: "Deals", price: 1990, imageUrl: "https://picsum.photos/seed/deal6/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-7", name: "Deal 7", category: "Deals", price: 2890, imageUrl: "https://picsum.photos/seed/deal7/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-8", name: "Deal 8", category: "Deals", price: 3200, imageUrl: "https://picsum.photos/seed/deal8/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-9", name: "Deal 9", category: "Deals", price: 2690, imageUrl: "https://picsum.photos/seed/deal9/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-10", name: "Deal 10", category: "Deals", price: 490, imageUrl: "https://picsum.photos/seed/deal10/200/200", imageHint: "burger deal", kitchenId: "k3" },
  { id: "deal-11", name: "Deal 11", category: "Deals", price: 990, imageUrl: "https://picsum.photos/seed/deal11/200/200", imageHint: "pasta deal", kitchenId: "k1" },
  { id: "deal-12", name: "Deal 12", category: "Deals", price: 890, imageUrl: "https://picsum.photos/seed/deal12/200/200", imageHint: "combo deal", kitchenId: "k3" },
  { id: "deal-13", name: "Deal 13", category: "Deals", price: 1350, imageUrl: "https://picsum.photos/seed/deal13/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-14", name: "Deal 14", category: "Deals", price: 1290, imageUrl: "https://picsum.photos/seed/deal14/200/200", imageHint: "pizza deal", kitchenId: "k1" },
  { id: "deal-15", name: "Deal 15", category: "Deals", price: 1390, imageUrl: "https://picsum.photos/seed/deal15/200/200", imageHint: "shawarma deal", kitchenId: "k3" },
  { id: "deal-16", name: "Deal 16", category: "Deals", price: 2190, imageUrl: "https://picsum.photos/seed/deal16/200/200", imageHint: "shawarma deal", kitchenId: "k3" },
  { id: "deal-17", name: "Deal 17", category: "Deals", price: 2290, imageUrl: "https://picsum.photos/seed/deal17/200/200", imageHint: "burger deal", kitchenId: "k3" },

  // Original items
  { id: "classic-burger", name: "Classic Burger", category: "Burgers", price: 9.99, imageUrl: "https://picsum.photos/seed/burger1/200/200", imageHint: "classic burger", kitchenId: 'k3' },
  { id: "bacon-cheeseburger", name: "Bacon Cheeseburger", category: "Burgers", price: 11.99, imageUrl: "https://picsum.photos/seed/burger2/200/200", imageHint: "bacon burger", kitchenId: 'k3' },
  { id: "veggie-burger", name: "Veggie Burger", category: "Burgers", price: 10.99, imageUrl: "https://picsum.photos/seed/burger3/200/200", imageHint: "veggie burger", kitchenId: 'k3' },
  { id: "french-fries", name: "French Fries", category: "Sides", price: 3.99, imageUrl: "https://picsum.photos/seed/fries1/200/200", imageHint: "french fries", kitchenId: 'k3' },
  { id: "onion-rings", name: "Onion Rings", category: "Sides", price: 4.99, imageUrl: "https://picsum.photos/seed/rings1/200/200", imageHint: "onion rings", kitchenId: 'k3' },
  { id: "cola", name: "Cola", category: "Drinks", price: 1.99, imageUrl: "https://picsum.photos/seed/soda1/200/200", imageHint: "soda can", kitchenId: 'k2' },
  { id: "lemonade", name: "Lemonade", category: "Drinks", price: 2.49, imageUrl: "https://picsum.photos/seed/lemonade1/200/200", imageHint: "lemonade", kitchenId: 'k2' },
  { id: "chocolate-shake", name: "Chocolate Shake", category: "Shakes", price: 5.99, imageUrl: "https://picsum.photos/seed/cshake1/200/200", imageHint: "chocolate milkshake", kitchenId: 'k2' },
];

export const employees: Employee[] = [
  { id: "EMP-01", name: "Alice Johnson", role: "Manager", email: "alice@example.com", phone: "123-456-7890", hireDate: new Date("2022-01-15"), walletBalance: 150.75 },
  { id: "EMP-02", name: "Bob Williams", role: "Chef", email: "bob@example.com", phone: "123-456-7891", hireDate: new Date("2022-03-20"), walletBalance: 200.00 },
  { id: "EMP-03", name: "Charlie Brown", role: "Cashier", email: "charlie@example.com", phone: "123-456-7892", hireDate: new Date("2023-05-10"), walletBalance: 50.25 },
  { id: "EMP-04", name: "Diana Miller", role: "Delivery", email: "diana@example.com", phone: "123-456-7893", hireDate: new Date("2023-08-01"), walletBalance: 75.50 },
  { id: "EMP-05", name: "Ethan Green", role: "Waiter", email: "ethan@example.com", phone: "123-456-7894", hireDate: new Date("2023-09-15"), walletBalance: 120.00 },
];

export const orders: Order[] = [
  { id: "ORD-001", token: "ABT45E", customerName: "John Doe", items: [{ menuItem: menuItems[0], quantity: 1 }, { menuItem: menuItems[3], quantity: 1 }, { menuItem: menuItems[5], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 15.97, tableId: 'T-02', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-002", token: "G3R2G2", customerName: "Jane Smith", items: [{ menuItem: menuItems[1], quantity: 2 }], status: "New", createdAt: new Date(), total: 23.98, paymentStatus: 'Unpaid', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-003", token: "H12F5G", customerName: "Peter Jones", items: [{ menuItem: menuItems[2], quantity: 1 }, { menuItem: menuItems[4], quantity: 1 }], status: "Ready", createdAt: new Date(), total: 15.98, paymentStatus: 'Paid', orderType: 'Dine In', employeeId: "EMP-05", employeeName: "Ethan Green" },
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
