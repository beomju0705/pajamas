import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HeroSlider from '../components/HeroSlider';

export default function Home() {
  const [word, setWord] = useState('');
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8081/api/pajamas/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.includes(word)
  );

  const popularProducts = products.slice(0, 5); // Select top 5 for slider

  return (
    <div style={{ padding: 20, fontFamily: "'Noto Sans KR', sans-serif" }}>
      <HeroSlider products={popularProducts} />

      <h2 style={{ fontSize: 22, marginBottom: 10 }}>베스트</h2>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <input
          style={{ flex: 1, padding: 8, fontSize: 14 }}
          value={word}
          onChange={e => setWord(e.target.value)}
          placeholder="검색어 입력"
        />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 20
      }}
      >
        {filteredProducts.map(product => (
          <div
            key={product.id}
            style={{
              border: '1px solid #f0f0f0',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 4px 8px rgba(0,0,0,0.03)',
              background: '#fff',
              cursor: 'pointer'
            }}
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: 400, objectFit: 'cover' }}
            />
            <div style={{ padding: 12 }}>
              <h3 style={{ fontSize: 16, margin: '0 0 4px' }}>{product.name}</h3>
              <p style={{ fontSize: 14, color: '#888', margin: '0 0 10px' }}>
                ₩{product.price.toLocaleString()}
              </p>
              <button
                style={{
                  width: '100%',
                  padding: 8,
                  background: '#000',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 4,
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/product/${product.id}`);
                }}
              >
                구매하기
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
