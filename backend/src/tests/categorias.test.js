const request = require('supertest');
const app = require('../app');

describe('Categorias API', () => {
  let adminToken;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ correo: 'admin@tiendadeportiva.com', password: 'admin123' });

    adminToken = res.body.token;
  });

  describe('GET /api/categorias', () => {
    it('should list all categories', async () => {
      const res = await request(app).get('/api/categorias');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('POST /api/categorias', () => {
    it('should create category with admin token', async () => {
      const res = await request(app)
        .post('/api/categorias')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ nombre: 'Test Category', descripcion: 'Category for testing' });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('nombre', 'Test Category');
    });
  });

  describe('DELETE /api/categorias/:id', () => {
    it('should delete category', async () => {
      const createRes = await request(app)
        .post('/api/categorias')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ nombre: 'Temp Category' });

      const res = await request(app)
        .delete(`/api/categorias/${createRes.body.id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
    });
  });
});
