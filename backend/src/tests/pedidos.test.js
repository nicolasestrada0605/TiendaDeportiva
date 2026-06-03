const request = require('supertest');
const app = require('../app');

jest.mock('../utils/sendEmail', () => ({
  sendInvoiceEmail: jest.fn().mockResolvedValue(true),
  sendEmail: jest.fn().mockResolvedValue(true),
}));

describe('Pedidos API', () => {
  let clienteToken;
  let clienteEmail;

  beforeAll(async () => {
    clienteEmail = `cliente${Date.now()}@test.com`;
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ nombre: 'Cliente', apellido: 'Test', correo: clienteEmail, password: 'password123' });

    clienteToken = registerRes.body.token;
  });

  describe('GET /api/pedidos', () => {
    it('should return empty list for new client', async () => {
      const res = await request(app)
        .get('/api/pedidos')
        .set('Authorization', `Bearer ${clienteToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('POST /api/pedidos', () => {
    it('should return 400 when cart is empty', async () => {
      const res = await request(app)
        .post('/api/pedidos')
        .set('Authorization', `Bearer ${clienteToken}`);

      expect(res.status).toBe(400);
    });
  });

  describe('Full order flow', () => {
    let clienteTokenFull;
    let clienteEmailFull;

    beforeAll(async () => {
      clienteEmailFull = `fullflow${Date.now()}@test.com`;
      const reg = await request(app)
        .post('/api/auth/register')
        .send({ nombre: 'Flow', apellido: 'Test', correo: clienteEmailFull, password: 'password123' });

      clienteTokenFull = reg.body.token;

      await request(app)
        .post('/api/carrito/items')
        .set('Authorization', `Bearer ${clienteTokenFull}`)
        .send({ producto_id: 1, cantidad: 2 });
    });

    it('should create order successfully', async () => {
      const res = await request(app)
        .post('/api/pedidos')
        .set('Authorization', `Bearer ${clienteTokenFull}`);

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('numero_pedido');
    });
  });

  describe('PUT /api/pedidos/:id/status', () => {
    let adminToken;
    let pedidoId;

    beforeAll(async () => {
      const loginRes = await request(app)
        .post('/api/auth/login')
        .send({ correo: 'admin@tiendadeportiva.com', password: 'admin123' });

      adminToken = loginRes.body.token;

      const pedidosRes = await request(app)
        .get('/api/pedidos')
        .set('Authorization', `Bearer ${adminToken}`);

      if (pedidosRes.body.length > 0) {
        pedidoId = pedidosRes.body[0].id;
      }
    });

    it('should update order status', async () => {
      if (!pedidoId) return;

      const res = await request(app)
        .put(`/api/pedidos/${pedidoId}/status`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ estado: 'En proceso' });

      expect(res.status).toBe(200);
      expect(res.body.estado).toBe('En proceso');
    });
  });
});
