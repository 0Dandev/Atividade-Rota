

import React from 'react';
import { Link } from 'react-router-dom';
// Importa nossa lista de produtos
import { products } from '../data'; 

function Home() {
  return (
    <div className="page-container">
      <h1>Página Inicial - Lista de Produtos</h1>
      
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-item">
            <h2>{product.name}</h2>
            <p className="product-price">{product.price}</p>
            {/* O Link agora está no nome do produto */}
            <Link to={`/product/${product.id}`} className="details-link">
              Ver Detalhes
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;