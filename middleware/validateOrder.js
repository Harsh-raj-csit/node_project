const coffeeTypes = ['Espresso', 'Americano', 'Latte', 'Cappuccino', 'Mocha', 'Cold Brew'];
const sizes = ['Small', 'Medium', 'Large'];
const statuses = ['Pending', 'Preparing', 'Ready', 'Completed'];

function normalizeOrder(body) {
  return {
    customerName: String(body.customerName || '').trim(),
    email: String(body.email || '').trim().toLowerCase(),
    coffeeType: String(body.coffeeType || '').trim(),
    size: String(body.size || '').trim(),
    quantity: Number.parseInt(body.quantity, 10),
    status: body.status ? String(body.status).trim() : 'Pending',
    notes: String(body.notes || '').trim()
  };
}

function validateOrder(req, res, next) {
  const order = normalizeOrder(req.body);
  const errors = {};

  if (order.customerName.length < 2) {
    errors.customerName = 'Customer name must be at least 2 characters.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!coffeeTypes.includes(order.coffeeType)) {
    errors.coffeeType = 'Select a coffee type.';
  }

  if (!sizes.includes(order.size)) {
    errors.size = 'Select a size.';
  }

  if (!Number.isInteger(order.quantity) || order.quantity < 1 || order.quantity > 20) {
    errors.quantity = 'Quantity must be between 1 and 20.';
  }

  if (!statuses.includes(order.status)) {
    errors.status = 'Select a valid order status.';
  }

  if (Object.keys(errors).length > 0) {
    req.validationErrors = errors;
    req.validatedOrder = order;
    return next();
  }

  req.validatedOrder = order;
  return next();
}

module.exports = {
  validateOrder,
  coffeeTypes,
  sizes,
  statuses
};
