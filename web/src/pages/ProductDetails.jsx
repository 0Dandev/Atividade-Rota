

import React from 'react';
import { useParams, Link } from 'react-router-dom';
// Importa nossa lista de produtos
import { products } from '../data';

function ProductDetails() {
  // Pega o 'id' da URL (ex: /product/1)
  const { id } = useParams();

  // Encontra o produto na nossa lista usando o ID
  
  const product = products.find(p => p.id == id);

  // Se o produto não for encontrado
  if (!product) {
    return (
      <div className="page-container">
        <h1>Produto não encontrado!</h1>
        <Link to="/" className="back-link">Voltar para a Home</Link>
      </div>
    );
  }

  // Se o produto for encontrado
  return (
    <div className="page-container product-detail">
      <h1>{product.name}</h1>
      <p className="product-price-detail">{product.price}</p>
      <p className="product-description">{product.description}</p>
      <br />
      <Link to="/" className="back-link">Voltar para a Home</Link>
    </div>
  );
}

export default ProductDetails;