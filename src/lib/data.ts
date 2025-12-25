import type { MenuItem, Order, Employee, InventoryItem, Table, Customer } from "@/types";

export const menuItems: MenuItem[] = [
  // Pizzas
  { id: "pizza-1-s", name: "Chicken Tikka Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "chicken pizza" },
  { id: "pizza-1-m", name: "Chicken Tikka Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "chicken pizza" },
  { id: "pizza-1-l", name: "Chicken Tikka Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "chicken pizza" },
  { id: "pizza-1-xl", name: "Chicken Tikka Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza1/200/200", imageHint: "chicken pizza" },
  { id: "pizza-2-s", name: "Chicken Fajita Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "fajita pizza" },
  { id: "pizza-2-m", name: "Chicken Fajita Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "fajita pizza" },
  { id: "pizza-2-l", name: "Chicken Fajita Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "fajita pizza" },
  { id: "pizza-2-xl", name: "Chicken Fajita Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza2/200/200", imageHint: "fajita pizza" },
  { id: "pizza-3-s", name: "Hont and Spicy Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza3/200/200", imageHint: "spicy pizza" },
  { id: "pizza-3-m", name: "Hont and Spicy Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza3/200/200", imageHint: "spicy pizza" },
  { id: "pizza-3-l", name: "Hont and Spicy Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza3/200/200", imageHint: "spicy pizza" },
  { id: "pizza-3-xl", name: "Hont and Spicy Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza3/200/200", imageHint: "spicy pizza" },
  { id: "pizza-4-s", name: "Crispy Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza4/200/200", imageHint: "crispy pizza" },
  { id: "pizza-4-m", name: "Crispy Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza4/200/200", imageHint: "crispy pizza" },
  { id: "pizza-4-l", name: "Crispy Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza4/200/200", imageHint: "crispy pizza" },
  { id: "pizza-4-xl", name: "Crispy Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza4/200/200", imageHint: "crispy pizza" },
  { id: "pizza-5-s", name: "Punjabi Chicken Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza5/200/200", imageHint: "punjabi pizza" },
  { id: "pizza-5-m", name: "Punjabi Chicken Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza5/200/200", imageHint: "punjabi pizza" },
  { id: "pizza-5-l", name: "Punjabi Chicken Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza5/200/200", imageHint: "punjabi pizza" },
  { id: "pizza-5-xl", name: "Punjabi Chicken Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza5/200/200", imageHint: "punjabi pizza" },
  { id: "pizza-6-s", name: "Bar B. Q Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza6/200/200", imageHint: "bbq pizza" },
  { id: "pizza-6-m", name: "Bar B. Q Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza6/200/200", imageHint: "bbq pizza" },
  { id: "pizza-6-l", name: "Bar B. Q Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza6/200/200", imageHint: "bbq pizza" },
  { id: "pizza-6-xl", name: "Bar B. Q Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza6/200/200", imageHint: "bbq pizza" },
  { id: "pizza-7-s", name: "Cheese Lover Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza7/200/200", imageHint: "cheese pizza" },
  { id: "pizza-7-m", name: "Cheese Lover Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza7/200/200", imageHint: "cheese pizza" },
  { id: "pizza-7-l", name: "Cheese Lover Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza7/200/200", imageHint: "cheese pizza" },
  { id: "pizza-7-xl", name: "Cheese Lover Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza7/200/200", imageHint: "cheese pizza" },
  { id: "pizza-8-s", name: "Vegetable Pizza (Small)", category: "Pizza", price: 520, imageUrl: "https://picsum.photos/seed/pizza8/200/200", imageHint: "vegetable pizza" },
  { id: "pizza-8-m", name: "Vegetable Pizza (Medium)", category: "Pizza", price: 840, imageUrl: "https://picsum.photos/seed/pizza8/200/200", imageHint: "vegetable pizza" },
  { id: "pizza-8-l", name: "Vegetable Pizza (Large)", category: "Pizza", price: 1190, imageUrl: "https://picsum.photos/seed/pizza8/200/200", imageHint: "vegetable pizza" },
  { id: "pizza-8-xl", name: "Vegetable Pizza (XL)", category: "Pizza", price: 1790, imageUrl: "https://picsum.photos/seed/pizza8/200/200", imageHint: "vegetable pizza" },
  
  // AMPF Special Pizzas
  { id: "pizza-sp1-s", name: "AMPF Special Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp1/200/200", imageHint: "specialty pizza" },
  { id: "pizza-sp1-m", name: "AMPF Special Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp1/200/200", imageHint: "specialty pizza" },
  { id: "pizza-sp1-l", name: "AMPF Special Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp1/200/200", imageHint: "specialty pizza" },
  { id: "pizza-sp1-xl", name: "AMPF Special Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp1/200/200", imageHint: "specialty pizza" },
  { id: "pizza-sp2-s", name: "Kabab Crust Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp2/200/200", imageHint: "kebab pizza" },
  { id: "pizza-sp2-m", name: "Kabab Crust Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp2/200/200", imageHint: "kebab pizza" },
  { id: "pizza-sp2-l", name: "Kabab Crust Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp2/200/200", imageHint: "kebab pizza" },
  { id: "pizza-sp2-xl", name: "Kabab Crust Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp2/200/200", imageHint: "kebab pizza" },
  { id: "pizza-sp3-s", name: "Cheese Crust Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp3/200/200", imageHint: "cheese crust" },
  { id: "pizza-sp3-m", name: "Cheese Crust Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp3/200/200", imageHint: "cheese crust" },
  { id: "pizza-sp3-l", name: "Cheese Crust Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp3/200/200", imageHint: "cheese crust" },
  { id: "pizza-sp3-xl", name: "Cheese Crust Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp3/200/200", imageHint: "cheese crust" },
  { id: "pizza-sp4-s", name: "Malai Botti Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp4/200/200", imageHint: "malai boti" },
  { id: "pizza-sp4-m", name: "Malai Botti Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp4/200/200", imageHint: "malai boti" },
  { id: "pizza-sp4-l", name: "Malai Botti Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp4/200/200", imageHint: "malai boti" },
  { id: "pizza-sp4-xl", name: "Malai Botti Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp4/200/200", imageHint: "malai boti" },
  { id: "pizza-sp5-s", name: "Crown Crust Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp5/200/200", imageHint: "crown pizza" },
  { id: "pizza-sp5-m", name: "Crown Crust Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp5/200/200", imageHint: "crown pizza" },
  { id: "pizza-sp5-l", name: "Crown Crust Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp5/200/200", imageHint: "crown pizza" },
  { id: "pizza-sp5-xl", name: "Crown Crust Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp5/200/200", imageHint: "crown pizza" },
  { id: "pizza-sp6-s", name: "Seekh Kabab Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp6/200/200", imageHint: "seekh kebab" },
  { id: "pizza-sp6-m", name: "Seekh Kabab Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp6/200/200", imageHint: "seekh kebab" },
  { id: "pizza-sp6-l", name: "Seekh Kabab Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp6/200/200", imageHint: "seekh kebab" },
  { id: "pizza-sp6-xl", name: "Seekh Kabab Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp6/200/200", imageHint: "seekh kebab" },
  { id: "pizza-sp7-s", name: "Bon Fire Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp7/200/200", imageHint: "bonfire pizza" },
  { id: "pizza-sp7-m", name: "Bon Fire Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp7/200/200", imageHint: "bonfire pizza" },
  { id: "pizza-sp7-l", name: "Bon Fire Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp7/200/200", imageHint: "bonfire pizza" },
  { id: "pizza-sp7-xl", name: "Bon Fire Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp7/200/200", imageHint: "bonfire pizza" },
  { id: "pizza-sp8-s", name: "Lazania Pizza (Small)", category: "Pizza", price: 650, imageUrl: "https://picsum.photos/seed/pizza-sp8/200/200", imageHint: "lasagna pizza" },
  { id: "pizza-sp8-m", name: "Lazania Pizza (Medium)", category: "Pizza", price: 1090, imageUrl: "https://picsum.photos/seed/pizza-sp8/200/200", imageHint: "lasagna pizza" },
  { id: "pizza-sp8-l", name: "Lazania Pizza (Large)", category: "Pizza", price: 1450, imageUrl: "https://picsum.photos/seed/pizza-sp8/200/200", imageHint: "lasagna pizza" },
  { id: "pizza-sp8-xl", name: "Lazania Pizza (XL)", category: "Pizza", price: 2190, imageUrl: "https://picsum.photos/seed/pizza-sp8/200/200", imageHint: "lasagna pizza" },

  // Other Pizza Section Items
  { id: "chicken-cheese-stick", name: "Chicken Cheese Stick", category: "Pizza", price: 540, imageUrl: "https://picsum.photos/seed/ccstick/200/200", imageHint: "cheese stick" },
  { id: "spin-roll", name: "Spin Roll", category: "Pizza", price: 540, imageUrl: "https://picsum.photos/seed/spinroll/200/200", imageHint: "spin roll" },
  
  // Wraps
  { id: "wrap-1", name: "Chicken Wrap", category: "Wraps", price: 270, imageUrl: "https://picsum.photos/seed/wrap1/200/200", imageHint: "chicken wrap" },
  { id: "wrap-2", name: "Crunch Wrap", category: "Wraps", price: 320, imageUrl: "https://picsum.photos/seed/wrap2/200/200", imageHint: "crunch wrap" },
  { id: "wrap-3", name: "Special Wrap", category: "Wraps", price: 370, imageUrl: "https://picsum.photos/seed/wrap3/200/200", imageHint: "special wrap" },
  { id: "wrap-4", name: "Grill Wrap", category: "Wraps", price: 370, imageUrl: "https://picsum.photos/seed/wrap4/200/200", imageHint: "grill wrap" },
  { id: "wrap-5", name: "Arabian Wrap", category: "Wraps", price: 370, imageUrl: "https://picsum.photos/seed/wrap5/200/200", imageHint: "arabian wrap" },
  
  // Sandwiches
  { id: "sandwich-1", name: "AMPF Special Sandwich", category: "Sandwich", price: 470, imageUrl: "https://picsum.photos/seed/sandwich1/200/200", imageHint: "specialty sandwich" },
  { id: "sandwich-2", name: "Chicken Cheese Sandwich", category: "Sandwich", price: 420, imageUrl: "https://picsum.photos/seed/sandwich2/200/200", imageHint: "cheese sandwich" },
  { id: "sandwich-3", name: "Pari Pari Sandwich", category: "Sandwich", price: 470, imageUrl: "https://picsum.photos/seed/sandwich3/200/200", imageHint: "pari pari" },
  { id: "sandwich-4", name: "Club Sandwich", category: "Sandwich", price: 420, imageUrl: "https://picsum.photos/seed/sandwich4/200/200", imageHint: "club sandwich" },
  { id: "sandwich-5", name: "Vegitable Sandwich", category: "Sandwich", price: 370, imageUrl: "https://picsum.photos/seed/sandwich5/200/200", imageHint: "veggie sandwich" },
  { id: "sandwich-6", name: "Grill Sandwich", category: "Sandwich", price: 470, imageUrl: "https://picsum.photos/seed/sandwich6/200/200", imageHint: "grill sandwich" },

  // Fries
  { id: "fries-1", name: "Fries (Small)", category: "Fries", price: 150, imageUrl: "https://picsum.photos/seed/fries1/200/200", imageHint: "french fries" },
  { id: "fries-2", name: "Fries (Medium)", category: "Fries", price: 290, imageUrl: "https://picsum.photos/seed/fries2/200/200", imageHint: "french fries" },
  { id: "fries-3", name: "Fries (Large)", category: "Fries", price: 440, imageUrl: "https://picsum.photos/seed/fries3/200/200", imageHint: "french fries" },
  { id: "fries-4", name: "Small Salty Fries", category: "Fries", price: 150, imageUrl: "https://picsum.photos/seed/fries4/200/200", imageHint: "salty fries" },
  { id: "fries-5", name: "Medium Salty Fries", category: "Fries", price: 290, imageUrl: "https://picsum.photos/seed/fries5/200/200", imageHint: "salty fries" },
  { id: "fries-6", name: "Large Salty Fries", category: "Fries", price: 440, imageUrl: "https://picsum.photos/seed/fries6/200/200", imageHint: "salty fries" },
  { id: "fries-7", name: "Loaded Fries", category: "Fries", price: 440, imageUrl: "https://picsum.photos/seed/fries7/200/200", imageHint: "loaded fries" },

  // Desserts
  { id: "dessert-1", name: "Brownies", category: "Desserts", price: 360, imageUrl: "https://picsum.photos/seed/dessert1/200/200", imageHint: "brownie" },
  { id: "dessert-2", name: "Molten Lawa", category: "Desserts", price: 360, imageUrl: "https://picsum.photos/seed/dessert2/200/200", imageHint: "lava cake" },
  { id: "dessert-3", name: "Russian Salad", category: "Desserts", price: 250, imageUrl: "https://picsum.photos/seed/dessert3/200/200", imageHint: "fruit salad" },
  { id: "dessert-4", name: "Ice Cream (per scope)", category: "Desserts", price: 180, imageUrl: "https://picsum.photos/seed/dessert4/200/200", imageHint: "ice cream" },
  
  // Milk Shakes
  { id: "shake-1", name: "Mango Shake", category: "Milk Shake", price: 200, imageUrl: "https://picsum.photos/seed/shake1/200/200", imageHint: "mango shake" },
  { id: "shake-2", name: "Apple Shake", category: "Milk Shake", price: 180, imageUrl: "https://picsum.photos/seed/shake2/200/200", imageHint: "apple shake" },
  { id: "shake-3", name: "Banana Shake", category: "Milk Shake", price: 160, imageUrl: "https://picsum.photos/seed/shake3/200/200", imageHint: "banana shake" },
  { id: "shake-4", name: "Apple Banana Mix", category: "Milk Shake", price: 180, imageUrl: "https://picsum.photos/seed/shake4/200/200", imageHint: "fruit shake" },
  { id: "shake-5", name: "Strawberry Shake", category: "Milk Shake", price: 200, imageUrl: "https://picsum.photos/seed/shake5/200/200", imageHint: "strawberry shake" },
  { id: "shake-6", name: "Pineapple Milk Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake6/200/200", imageHint: "pineapple shake" },
  { id: "shake-7", name: "Mix Fruit Shake", category: "Milk Shake", price: 250, imageUrl: "https://picsum.photos/seed/shake7/200/200", imageHint: "fruit shake" },
  { id: "shake-8", name: "Ice Creame Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake8/200/200", imageHint: "ice cream shake" },
  { id: "shake-9", name: "Kulfa Khajoor Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake9/200/200", imageHint: "specialty shake" },
  { id: "shake-10", name: "Khajor Khoaya Milk Shake", category: "Milk Shake", price: 350, imageUrl: "https://picsum.photos/seed/shake10/200/200", imageHint: "specialty shake" },
  { id: "shake-11", name: "Badam Milk Shake", category: "Milk Shake", price: 650, imageUrl: "https://picsum.photos/seed/shake11/200/200", imageHint: "almond shake" },

  // Deals
  { id: "deal-1", name: "Deal 1", category: "Deals", price: 3990, imageUrl: "https://picsum.photos/seed/deal1/200/200", imageHint: "pizza deal" },
  { id: "deal-2", name: "Deal 2", category: "Deals", price: 1190, imageUrl: "https://picsum.photos/seed/deal2/200/200", imageHint: "burger deal" },
  { id: "deal-3", name: "Deal 3", category: "Deals", price: 1250, imageUrl: "https://picsum.photos/seed/deal3/200/200", imageHint: "pizza deal" },
  { id: "deal-4", name: "Deal 4", category: "Deals", price: 1590, imageUrl: "https://picsum.photos/seed/deal4/200/200", imageHint: "burger deal" },
  { id: "deal-5", name: "Deal 5", category: "Deals", price: 1890, imageUrl: "https://picsum.photos/seed/deal5/200/200", imageHint: "pizza deal" },
  { id: "deal-6", name: "Deal 6", category: "Deals", price: 1990, imageUrl: "https://picsum.photos/seed/deal6/200/200", imageHint: "pizza deal" },
  { id: "deal-7", name: "Deal 7", category: "Deals", price: 2890, imageUrl: "https://picsum.photos/seed/deal7/200/200", imageHint: "pizza deal" },
  { id: "deal-8", name: "Deal 8", category: "Deals", price: 3200, imageUrl: "https://picsum.photos/seed/deal8/200/200", imageHint: "pizza deal" },
  { id: "deal-9", name: "Deal 9", category: "Deals", price: 2690, imageUrl: "https://picsum.photos/seed/deal9/200/200", imageHint: "pizza deal" },
  { id: "deal-10", name: "Deal 10", category: "Deals", price: 490, imageUrl: "https://picsum.photos/seed/deal10/200/200", imageHint: "burger deal" },
  { id: "deal-11", name: "Deal 11", category: "Deals", price: 990, imageUrl: "https://picsum.photos/seed/deal11/200/200", imageHint: "pasta deal" },
  { id: "deal-12", name: "Deal 12", category: "Deals", price: 890, imageUrl: "https://picsum.photos/seed/deal12/200/200", imageHint: "combo deal" },
  { id: "deal-13", name: "Deal 13", category: "Deals", price: 1350, imageUrl: "https://picsum.photos/seed/deal13/200/200", imageHint: "pizza deal" },
  { id: "deal-14", name: "Deal 14", category: "Deals", price: 1290, imageUrl: "https://picsum.photos/seed/deal14/200/200", imageHint: "pizza deal" },
  { id: "deal-15", name: "Deal 15", category: "Deals", price: 1390, imageUrl: "https://picsum.photos/seed/deal15/200/200", imageHint: "shawarma deal" },
  { id: "deal-16", name: "Deal 16", category: "Deals", price: 2190, imageUrl: "https://picsum.photos/seed/deal16/200/200", imageHint: "shawarma deal" },
  { id: "deal-17", name: "Deal 17", category: "Deals", price: 2290, imageUrl: "https://picsum.photos/seed/deal17/200/200", imageHint: "burger deal" },

  // Original items
  { id: "classic-burger", name: "Classic Burger", category: "Burgers", price: 9.99, imageUrl: "https://picsum.photos/seed/burger1/200/200", imageHint: "classic burger" },
  { id: "bacon-cheeseburger", name: "Bacon Cheeseburger", category: "Burgers", price: 11.99, imageUrl: "https://picsum.photos/seed/burger2/200/200", imageHint: "bacon burger" },
  { id: "veggie-burger", name: "Veggie Burger", category: "Burgers", price: 10.99, imageUrl: "https://picsum.photos/seed/burger3/200/200", imageHint: "veggie burger" },
  { id: "french-fries", name: "French Fries", category: "Sides", price: 3.99, imageUrl: "https://picsum.photos/seed/fries1/200/200", imageHint: "french fries" },
  { id: "onion-rings", name: "Onion Rings", category: "Sides", price: 4.99, imageUrl: "https://picsum.photos/seed/rings1/200/200", imageHint: "onion rings" },
  { id: "cola", name: "Cola", category: "Drinks", price: 1.99, imageUrl: "https://picsum.photos/seed/soda1/200/200", imageHint: "soda can" },
  { id: "lemonade", name: "Lemonade", category: "Drinks", price: 2.49, imageUrl: "https://picsum.photos/seed/lemonade1/200/200", imageHint: "lemonade" },
  { id: "chocolate-shake", name: "Chocolate Shake", category: "Shakes", price: 5.99, imageUrl: "https://picsum.photos/seed/cshake1/200/200", imageHint: "chocolate milkshake" },
];

export const employees: Employee[] = [
  { id: "EMP-01", name: "Alice Johnson", role: "Manager", email: "alice@example.com", phone: "123-456-7890", hireDate: new Date("2022-01-15"), walletBalance: 150.75 },
  { id: "EMP-02", name: "Bob Williams", role: "Chef", email: "bob@example.com", phone: "123-456-7891", hireDate: new Date("2022-03-20"), walletBalance: 200.00 },
  { id: "EMP-03", name: "Charlie Brown", role: "Cashier", email: "charlie@example.com", phone: "123-456-7892", hireDate: new Date("2023-05-10"), walletBalance: 50.25 },
  { id: "EMP-04", name: "Diana Miller", role: "Delivery", email: "diana@example.com", phone: "123-456-7893", hireDate: new Date("2023-08-01"), walletBalance: 75.50 },
  { id: "EMP-05", name: "Ethan Green", role: "Waiter", email: "ethan@example.com", phone: "123-456-7894", hireDate: new Date("2023-09-15"), walletBalance: 120.00 },
];

export const orders: Order[] = [
  { id: "ORD-001", customerName: "John Doe", items: [{ menuItem: menuItems[0], quantity: 1 }, { menuItem: menuItems[3], quantity: 1 }, { menuItem: menuItems[5], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 15.97, tableId: 'T-02', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-002", customerName: "Jane Smith", items: [{ menuItem: menuItems[1], quantity: 2 }], status: "New", createdAt: new Date(), total: 23.98, paymentStatus: 'Unpaid', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown" },
  { id: "ORD-003", customerName: "Peter Jones", items: [{ menuItem: menuItems[2], quantity: 1 }, { menuItem: menuItems[4], quantity: 1 }], status: "Ready", createdAt: new Date(), total: 15.98, paymentStatus: 'Paid', orderType: 'Dine In', employeeId: "EMP-05", employeeName: "Ethan Green" },
  { id: "ORD-004", customerName: "Mary Johnson", items: [{ menuItem: menuItems[7], quantity: 1 }], status: "Delivered", createdAt: new Date(Date.now() - 1000 * 60 * 30), total: 5.99, paymentStatus: 'Paid', orderType: 'Delivery', employeeId: "EMP-04", employeeName: "Diana Miller" },
  { id: "ORD-005", customerName: "Chris Lee", items: [{ menuItem: menuItems[0], quantity: 1 }, { menuItem: menuItems[4], quantity: 1 }], status: "In Progress", createdAt: new Date(), total: 14.98, tableId: 'T-06', paymentStatus: 'Unpaid', orderType: 'Dine In', employeeId: "EMP-05", employeeName: "Ethan Green" },
  { id: "ORD-006", customerName: "Patricia Brown", items: [{ menuItem: menuItems[6], quantity: 2 }, { menuItem: menuItems[3], quantity: 2 }], status: "Cancelled", createdAt: new Date(), total: 12.96, paymentStatus: 'Cancelled', orderType: 'Take Away', employeeId: "EMP-03", employeeName: "Charlie Brown" },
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
