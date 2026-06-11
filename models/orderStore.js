const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const dataFile = path.join(__dirname, '..', 'data', 'orders.json');

async function ensureDataFile() {
  try {
    await fs.access(dataFile);
  } catch {
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    await fs.writeFile(dataFile, '[]');
  }
}

async function readOrders() {
  await ensureDataFile();
  const raw = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(raw);
}

async function writeOrders(orders) {
  await fs.writeFile(dataFile, JSON.stringify(orders, null, 2));
}

async function getAll() {
  const orders = await readOrders();
  return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function getById(id) {
  const orders = await readOrders();
  return orders.find((order) => order.id === id);
}

async function create(orderInput) {
  const orders = await readOrders();
  const now = new Date().toISOString();
  const order = {
    id: crypto.randomUUID(),
    ...orderInput,
    status: 'Pending',
    createdAt: now,
    updatedAt: now
  };

  orders.push(order);
  await writeOrders(orders);
  return order;
}

async function update(id, orderInput) {
  const orders = await readOrders();
  const index = orders.findIndex((order) => order.id === id);

  if (index === -1) {
    return null;
  }

  orders[index] = {
    ...orders[index],
    ...orderInput,
    updatedAt: new Date().toISOString()
  };

  await writeOrders(orders);
  return orders[index];
}

async function remove(id) {
  const orders = await readOrders();
  const nextOrders = orders.filter((order) => order.id !== id);

  if (nextOrders.length === orders.length) {
    return false;
  }

  await writeOrders(nextOrders);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
