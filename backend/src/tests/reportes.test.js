const request = require('supertest');
const app = require('../app');

describe('Reportes API', () => {
  let adminToken;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ correo: 'admin@tiendadeportiva.com', password: 'admin123' });

    adminToken = res.body.token;
  });

  describe('GET /api/reportes', () => {
    it('should return daily sales', async () => {
      const res = await request(app)
        .get('/api/reportes/ventas-diarias')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should return top products', async () => {
      const res = await request(app)
        .get('/api/reportes/productos-mas-vendidos')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should return critical inventory', async () => {
      const res = await request(app)
        .get('/api/reportes/inventario-critico')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should return total revenue', async () => {
      const res = await request(app)
        .get('/api/reportes/ingresos-totales')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('ingresos_totales');
    });

    it('should reject without auth', async () => {
      const res = await request(app).get('/api/reportes/ventas-diarias');
      expect(res.status).toBe(401);
    });
  });
});
