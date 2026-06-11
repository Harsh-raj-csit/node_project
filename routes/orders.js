const express = require('express');
const orderStore = require('../models/orderStore');
const { validateOrder, coffeeTypes, sizes, statuses } = require('../middleware/validateOrder');

const router = express.Router();

function formOptions(extra = {}) {
  return {
    coffeeTypes,
    sizes,
    statuses,
    errors: {},
    order: {
      customerName: '',
      email: '',
      coffeeType: '',
      size: '',
      quantity: 1,
      status: 'Pending',
      notes: ''
    },
    ...extra
  };
}

router.get('/', async (req, res, next) => {
  try {
    const orders = await orderStore.getAll();
    res.render('orders/index', { title: 'Coffee Orders', orders });
  } catch (err) {
    next(err);
  }
});

router.get('/new', (req, res) => {
  res.render('orders/form', formOptions({
    title: 'Place Coffee Order',
    action: '/orders',
    submitLabel: 'Add Order'
  }));
});

router.post('/', validateOrder, async (req, res, next) => {
  if (req.validationErrors) {
    return res.status(422).render('orders/form', formOptions({
      title: 'Place Coffee Order',
      action: '/orders',
      submitLabel: 'Add Order',
      errors: req.validationErrors,
      order: req.validatedOrder
    }));
  }

  try {
    const order = await orderStore.create(req.validatedOrder);
    res.redirect(`/orders/${order.id}`);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const order = await orderStore.getById(req.params.id);

    if (!order) {
      return res.status(404).render('error', {
        title: 'Order Not Found',
        message: 'No coffee order matches that ID.'
      });
    }

    res.render('orders/show', { title: 'Order Summary', order });
  } catch (err) {
    next(err);
  }
});

router.get('/:id/edit', async (req, res, next) => {
  try {
    const order = await orderStore.getById(req.params.id);

    if (!order) {
      return res.status(404).render('error', {
        title: 'Order Not Found',
        message: 'No coffee order matches that ID.'
      });
    }

    res.render('orders/form', formOptions({
      title: 'Update Coffee Order',
      action: `/orders/${order.id}/edit`,
      submitLabel: 'Save Changes',
      order
    }));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/edit', validateOrder, async (req, res, next) => {
  if (req.validationErrors) {
    return res.status(422).render('orders/form', formOptions({
      title: 'Update Coffee Order',
      action: `/orders/${req.params.id}/edit`,
      submitLabel: 'Save Changes',
      errors: req.validationErrors,
      order: { id: req.params.id, ...req.validatedOrder }
    }));
  }

  try {
    const order = await orderStore.update(req.params.id, req.validatedOrder);

    if (!order) {
      return res.status(404).render('error', {
        title: 'Order Not Found',
        message: 'No coffee order matches that ID.'
      });
    }

    res.redirect(`/orders/${order.id}`);
  } catch (err) {
    next(err);
  }
});

router.post('/:id/delete', async (req, res, next) => {
  try {
    await orderStore.remove(req.params.id);
    res.redirect('/orders');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
