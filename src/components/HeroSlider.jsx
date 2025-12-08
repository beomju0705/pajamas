import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSlider = ({ products }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === products.length - 1 ? 0 : prevIndex + 1
            );
        }, 3000); // Auto-slide every 3 seconds

        return () => clearInterval(timer);
    }, [products.length]);

    const goToNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prevIndex) =>
            prevIndex === products.length - 1 ? 0 : prevIndex + 1
        );
    };

    const goToPrev = (e) => {
        e.stopPropagation();
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? products.length - 1 : prevIndex - 1
        );
    };

    if (!products || products.length === 0) return null;

    const currentProduct = products[currentIndex];

    return (
        <div style={{
            position: 'relative',
            width: '100%',
            height: '400px',
            marginBottom: '40px',
            borderRadius: '12px',
            overflow: 'hidden',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
            onClick={() => navigate(`/product/${currentProduct.id}`)}
        >
            <div style={{
                width: '100%',
                height: '100%',
                backgroundImage: `url(${currentProduct.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transition: 'background-image 0.5s ease-in-out'
            }}>
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '40px',
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    color: 'white'
                }}>
                    <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>{currentProduct.name}</h2>
                    <p style={{ fontSize: '18px', marginBottom: '20px' }}>₩{currentProduct.price.toLocaleString()}</p>
                    <span style={{
                        padding: '8px 16px',
                        background: 'white',
                        color: 'black',
                        borderRadius: '20px',
                        fontWeight: 'bold',
                        fontSize: '14px'
                    }}>
                        지금 구경하기
                    </span>
                </div>
            </div>

            <button
                onClick={goToPrev}
                style={{
                    position: 'absolute',
                    left: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.3)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                ❮
            </button>
            <button
                onClick={goToNext}
                style={{
                    position: 'absolute',
                    right: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.3)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                ❯
            </button>

            <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                display: 'flex',
                gap: '8px'
            }}>
                {products.map((_, idx) => (
                    <div
                        key={idx}
                        style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: idx === currentIndex ? 'white' : 'rgba(255,255,255,0.5)',
                            transition: 'background 0.3s'
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
