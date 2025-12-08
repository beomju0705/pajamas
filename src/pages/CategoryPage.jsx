import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '../data/mockData';

const CategoryPage = ({ category, title }) => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const filtered = mockProducts.filter(p => p.category === category);
        setProducts(filtered);
    }, [category]);

    return (
        <div style={{ padding: 20, fontFamily: "'Noto Sans KR', sans-serif" }}>
            <h2 style={{ fontSize: 22, marginBottom: 20, textTransform: 'uppercase' }}>{title}</h2>

            {products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 50, color: '#888' }}>
                    상품이 준비중입니다.
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 20
                }}
                >
                    {products.map(product => (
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
            )}
        </div>
    );
};

export default CategoryPage;
