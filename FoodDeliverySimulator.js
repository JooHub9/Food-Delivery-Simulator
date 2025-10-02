// 2 - Restaurants Variables
let customers = []; // remove this and have the method getUserData() to return the 3 customers
const restaurants = [
  {
    id: 1,
    name: "Domino's Pizza",
    menu: [
      { item: 'Margherita', price: 15.95 },
      { item: 'Pepperoni Fans', price: 18.95 },
      { item: 'Extravaganzaa (Large)', price: 22.95 },
    ],
  },
  {
    id: 2,
    name: 'Mc Donalds',
    menu: [
      { item: 'CBO', price: 8.1 },
      { item: 'McRoyal Bacon', price: 7.4 },
      { item: 'Big Mac', price: 6.2 },
    ],
  },
];

// 3 & 4 - Classes
class User {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    this.orders = []; // starts empty
  }
}

class Order {
  constructor(user, restaurant, items) {
    this.user = user;
    this.restaurant = restaurant;
    this.items = items;
  }
  // Total Price Method
  totalPrice() {
    return this.items.reduce((accumulator, itemName) => {
      const menuOrder = this.restaurant.menu.find(
        (menu) => menu.item === itemName
      );
      return accumulator + (menuOrder ? menuOrder.price : 0);
    }, 0);
  }
}

class Delivery {
  constructor(order) {
    this.order = order;
    this.status = 'pending';
  }
  // Update Status Method
  updateStatus(newStatus) {
    // TODO: Criar variavel estática para status
    const allExistingStatus = [
      'pending',
      'confirmed',
      'on the way',
      'delivered',
    ];

    if (!allExistingStatus.includes(newStatus)) return alert('Status Error');

    console.log(`Delivery status ${newStatus}`);
  }
}

// 1 - Fetch API
async function getUsersData() {
  const url = 'https://anything.typicode.com/users';
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response Status: ${response.status}`);
    }

    const result = await response.json();
    customers = result.slice(0, 3); // return result.slice
    // console.log('costumers:', costumers);
  } catch (error) {
    console.error(error.message);
  }
}

// 5 - Async Functions
async function processOrder(order) {
  const statusPromise = (status, time) =>
    new Promise((resolve) =>
      setTimeout(() => {
        order.updateStatus(status);
        resolve();
      }, time)
    );

  // STATUS: CONFIRMED
  await statusPromise('confirmed', 1000);

  // STATUS: ON THE WAY
  await statusPromise('on the way', 2000);

  // STATUS: DELIVERED
  await statusPromise('delivered', 3000);
}

// TEST TIME!
//TODO: remove setTimeOut
setTimeout(() => {
  //TODO: customers = userData()
  //Order
  const user = new User(customers[0].id, customers[0].name);
  const order = new Order(user, restaurants[0], [
    'Margherita',
    'Pepperoni Fans',
  ]);
  console.log('order:', order);
  console.log('total price:', order.totalPrice());

  const delivery = new Delivery(order);
  processOrder(delivery);
}, 1000);

// 7 - ARRAY CHALLENGE
async function arrayChallenge() {
  //TODO: apply try/catch here!
  await getUsersData();

  const orders = [
    new Order(customers[0], restaurants[0], ['Margherita', 'Pepperoni Fans']),
    new Order(customers[1], restaurants[1], ['CBO']),
    new Order(customers[2], restaurants[0], ['Extravaganzaa (Large)']),
  ];

  const deliveries = [
    new Delivery(orders[0]),
    new Delivery(orders[1]),
    new Delivery(orders[2]),
  ];

  deliveries[0].status = 'delivered';
  deliveries[1].status = 'on the way';
  deliveries[2].status = 'delivered';

  // filter: Get all orders above €20.
  const ordersAbove20 = orders.filter((order) => order.totalPrice() > 20);
  console.log('orders above €20:', ordersAbove20);

  //map: List all delivery statuses.
  const allDeliveryStatuses = deliveries.map((order) => order.status);
  console.log('All Statuses:', allDeliveryStatuses);

  //find: Find a specific user’s orders by user.id
  function findUserOrder(user) {
    return orders.find((order) => order.user.id === user);
  }
  console.log(
    'specific user’s orders by user.id:',
    findUserOrder(customers[0].id)
  );

  //reduce: Calculate total revenue across all restaurants.
  const totalRevenue = orders.reduce(
    (accumulator, order) => accumulator + order.totalPrice(),
    0
  );
  console.log('Total Revenue:', totalRevenue);
}

arrayChallenge();

//TODO: BONUS!!!
