const request = require('supertest');
const app = require('../app');

describe('Productos API', () => {
  let adminToken;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ correo: 'admin@tiendadeportiva.com', password: 'admin123' });

    adminToken = res.body.token;
  });

  describe('GET /api/productos', () => {
    it('should list all products', async () => {
      const res = await request(app).get('/api/productos');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should filter by categoria_id', async () => {
      const res = await request(app).get('/api/productos?categoria_id=1');
      expect(res.status).toBe(200);
      res.body.forEach(p => {
        expect(p.categoria_id).toBe(1);
      });
    });

    it('should search products', async () => {
      const res = await request(app).get('/api/productos?search=Nike');
      expect(res.status).toBe(200);
    });
  });

  describe('GET /api/productos/:id', () => {
    it('should return a product by id', async () => {
      const res = await request(app).get('/api/productos/1');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('id', 1);
    });

    it('should return 404 for non-existent product', async () => {
      const res = await request(app).get('/api/productos/99999');
      expect(res.status).toBe(404);
    });
  });

  describe('POST /api/productos', () => {
    it('should create product with admin token', async () => {
      const res = await request(app)
        .post('/api/productos')
        .set('Authorization', `Bearer ${adminToken}`)
        .field('categoria_id', 1)
        .field('nombre', 'Producto Test')
        .field('precio', 99.99)
        .field('descripcion', 'Test description');

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('nombre', 'Producto Test');
    });

    it('should reject without auth', async () => {
      const res = await request(app)
        .post('/api/productos')
        .send({ categoria_id: 1, nombre: 'Test', precio: 99.99 });

      expect(res.status).toBe(401);
    });
  });

  describe('PUT /api/productos/:id', () => {
    it('should update product', async () => {
      const res = await request(app)
        .put('/api/productos/1')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ precio: 79.99 });

      expect(res.status).toBe(200);
      expect(Number(res.body.precio)).toBe(79.99);
    });
  });
});
