const request = require('supertest');
const app = require('../app');

describe('Carrito API', () => {
  let clienteToken;
  let clienteEmail;

  beforeAll(async () => {
    clienteEmail = `carttest${Date.now()}@test.com`;
    const res = await request(app)
      .post('/api/auth/register')
      .send({ nombre: 'Cart', apellido: 'Test', correo: clienteEmail, password: 'password123' });

    clienteToken = res.body.token;
  });

  describe('GET /api/carrito', () => {
    it('should return empty cart for new user', async () => {
      const res = await request(app)
        .get('/api/carrito')
        .set('Authorization', `Bearer ${clienteToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('items');
      expect(res.body.carrito).toHaveProperty('id');
    });
  });

  describe('POST /api/carrito/items', () => {
    it('should add product to cart', async () => {
      const res = await request(app)
        .post('/api/carrito/items')
        .set('Authorization', `Bearer ${clienteToken}`)
        .send({ producto_id: 1, cantidad: 2 });

      expect(res.status).toBe(200);
      expect(res.body.items.length).toBeGreaterThan(0);
    });

    it('should reject non-existent product', async () => {
      const res = await request(app)
        .post('/api/carrito/items')
        .set('Authorization', `Bearer ${clienteToken}`)
        .send({ producto_id: 99999, cantidad: 1 });

      expect(res.status).toBe(404);
    });
  });

  describe('DELETE /api/carrito', () => {
    it('should clear the cart', async () => {
      const res = await request(app)
        .delete('/api/carrito')
        .set('Authorization', `Bearer ${clienteToken}`);

      expect(res.status).toBe(200);
      expect(res.body.items.length).toBe(0);
    });
  });
});
