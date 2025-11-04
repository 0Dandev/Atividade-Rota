import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

// 1. Importe as páginas que criamos
import Home from './pages/Home';
// Lembre-se que você nomeou o arquivo como 'ProductDetails.jsx'
import ProductDetails from './pages/ProductDetails'; 

import './index.css';

// 2. Crie o roteador com as rotas do roteiro
const router = createBrowserRouter([
  {
    path: '/', // Rota da página inicial
    element: <Home />,
  },
  {
    path: '/product/:id', // Rota dos detalhes do produto
    element: <ProductDetails />,
  },
]);

// 3. Renderize o aplicativo usando o roteador
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);