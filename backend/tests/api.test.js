const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');

test.before(async () => {
  // Ensure DB connection is active
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quickbite_db');
  }
});

test.after(async () => {
  await mongoose.connection.close();
});

test('QuickBite Full-Stack Backend Test Suite', async (t) => {
  let userToken = '';
  let adminToken = '';
  let testUserId = '';
  let sampleFoodItem = null;
  let createdOrderId = '';

  await t.test('1. Health check returns 200 OK', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'healthy');
  });

  await t.test('2. User Login with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user@quickbite.com', password: 'User@123' });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.token);
    assert.equal(res.body.user.email, 'user@quickbite.com');
    userToken = res.body.token;
    testUserId = res.body.user.id;
  });

  await t.test('3. User Login with invalid credentials returns 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user@quickbite.com', password: 'WrongPassword' });

    assert.equal(res.status, 401);
    assert.equal(res.body.success, false);
  });

  await t.test('4. Admin Login works and returns admin role', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@quickbite.com', password: 'Admin@123' });

    assert.equal(res.status, 200);
    assert.equal(res.body.user.role, 'admin');
    adminToken = res.body.token;
  });

  await t.test('5. Protected /api/auth/me returns current user info', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${userToken}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.user.email, 'user@quickbite.com');
  });

  await t.test('6. Protected route without token returns 401', async () => {
    const res = await request(app).get('/api/auth/me');
    assert.equal(res.status, 401);
  });

  await t.test('7. GET /api/foods returns seeded food list', async () => {
    const res = await request(app).get('/api/foods');
    assert.equal(res.status, 200);
    assert.ok(res.body.data.length >= 20);
    sampleFoodItem = res.body.data[0];
  });

  await t.test('8. GET /api/foods with category filter works', async () => {
    const res = await request(app).get('/api/foods?category=Burgers');
    assert.equal(res.status, 200);
    assert.ok(res.body.data.length > 0);
    res.body.data.forEach((item) => {
      assert.equal(item.category, 'Burgers');
    });
  });

  await t.test('9. GET /api/foods/categories returns category counts', async () => {
    const res = await request(app).get('/api/foods/categories');
    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body.data));
    assert.ok(res.body.data.length > 0);
  });

  await t.test('10. Order creation validates required fields and computes total on server', async () => {
    assert.ok(sampleFoodItem, 'Sample food item must be present');

    const orderPayload = {
      customerName: 'Alex Morgan',
      phone: '+1 555-234-5678',
      deliveryAddress: {
        street: '123 Ocean Avenue, Apt 4B',
        city: 'Metropolis',
        state: 'CA',
        postalCode: '90210',
        instructions: 'Leave at front desk'
      },
      items: [
        {
          foodItemId: sampleFoodItem._id,
          quantity: 2,
          price: 1.0 // Attempt to pass fraudulent price!
        }
      ],
      paymentMethod: 'Cash on Delivery'
    };

    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${userToken}`)
      .send(orderPayload);

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data._id);
    createdOrderId = res.body.data._id;

    // Check that backend calculated price based on DB snapshot, not frontend submitted $1.00!
    const expectedSubtotal = Math.round(sampleFoodItem.price * 2 * 100) / 100;
    assert.equal(res.body.data.subtotal, expectedSubtotal);
    assert.equal(res.body.data.orderStatus, 'Placed');
  });

  await t.test('11. GET /api/orders/my-orders returns customer orders', async () => {
    const res = await request(app)
      .get('/api/orders/my-orders')
      .set('Authorization', `Bearer ${userToken}`);

    assert.equal(res.status, 200);
    assert.ok(res.body.data.length >= 1);
    assert.equal(res.body.data[0]._id.toString(), createdOrderId.toString());
  });

  await t.test('12. User cannot view another user\'s order without permission', async () => {
    // Register another fresh user
    const otherUserRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Bob Intruder',
        email: `bob_${Date.now()}@example.com`,
        password: 'Password123!'
      });

    const otherToken = otherUserRes.body.token;

    // Try accessing first user's order
    const unauthorizedRes = await request(app)
      .get(`/api/orders/${createdOrderId}`)
      .set('Authorization', `Bearer ${otherToken}`);

    assert.equal(unauthorizedRes.status, 403);
  });

  await t.test('13. Admin can update order status', async () => {
    const res = await request(app)
      .patch(`/api/admin/orders/${createdOrderId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Preparing', note: 'Kitchen started cooking' });

    assert.equal(res.status, 200);
    assert.equal(res.body.data.orderStatus, 'Preparing');
    assert.equal(res.body.data.statusTimeline.length, 2);
  });

  await t.test('14. Regular user cannot update order status via admin endpoint', async () => {
    const res = await request(app)
      .patch(`/api/admin/orders/${createdOrderId}/status`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ status: 'Delivered' });

    assert.equal(res.status, 403);
  });
});
