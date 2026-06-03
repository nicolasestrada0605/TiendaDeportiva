import { Link } from 'react-router-dom';

const categories = [
  { name: 'Camisetas', image: '👕', description: 'Camisetas transpirables' },
  { name: 'Pantalonetas', image: '🩳', description: 'Shorts y bermudas' },
  { name: 'Zapatos', image: '👟', description: 'Tenis deportivos' },
  { name: 'Sudaderas', image: '🧥', description: 'Buzos y sudaderas' },
  { name: 'Accesorios', image: '🧢', description: 'Gorras, guantes y más' },
];

export default function Inicio() {
  return (
    <div>
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Tu Tienda Deportiva
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Encuentra la mejor ropa y accesorios para tu deporte favorito
        </p>
        <Link to="/catalogo" className="btn-primary text-lg px-8 py-3">
          Ver Catálogo
        </Link>
      </section>

      <section className="py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Categorías</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <Link key={cat.name} to={`/catalogo?categoria=${cat.name}`}
              className="card text-center hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">{cat.image}</div>
              <h3 className="font-semibold text-lg">{cat.name}</h3>
              <p className="text-gray-500 text-sm">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-primary-50 rounded-2xl p-12 text-center my-12">
        <h2 className="text-2xl font-bold mb-4">¿Listo para entrenar?</h2>
        <p className="text-gray-600 mb-6">
          Explora nuestra colección y lleva tu rendimiento al siguiente nivel
        </p>
        <Link to="/catalogo" className="btn-primary px-8 py-3">
          Comprar Ahora
        </Link>
      </section>
    </div>
  );
}
