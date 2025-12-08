import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { mockReviews } from '../data/mockData';
import ReviewList from '../components/ReviewList';
import ReviewForm from '../components/ReviewForm';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:8081/api/pajamas/products/${id}`)
            .then(response => {
                setProduct(response.data);
            })
            .catch(error => {
                console.error('Error fetching product:', error);
                alert("상품을 찾을 수 없습니다.");
                navigate('/');
            });

        const productReviews = mockReviews.filter(r => r.productId === parseInt(id));
        setReviews(productReviews);
    }, [id, navigate]);

    const handleAddReview = (newReview) => {
        setReviews([...reviews, newReview]);
    };

    const handleAddToCart = () => {
        // Simple cart implementation using localStorage
        const cart = JSON.parse(localStorage.getItem('pajamas_cart')) || [];
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('pajamas_cart', JSON.stringify(cart));
        if (window.confirm("장바구니에 담았습니다. 장바구니로 이동하시겠습니까?")) {
            navigate('/cart');
        }
    };

    if (!product) return <div>Loading...</div>;

    return (
        <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '40px' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '400px', height: '500px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>{product.name}</h2>
                    <p style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
                        ₩{product.price.toLocaleString()}
                    </p>
                    <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.6', marginBottom: '40px' }}>
                        {product.description}
                    </p>
                    <button
                        onClick={handleAddToCart}
                        style={{
                            width: '100%',
                            padding: '15px',
                            fontSize: '18px',
                            background: '#000',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer'
                        }}
                    >
                        장바구니 담기
                    </button>
                </div>
            </div>

            <div style={{ marginTop: '60px' }}>
                <h3 style={{ fontSize: '22px', borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>
                    리뷰 ({reviews.length})
                </h3>
                <ReviewList reviews={reviews} />
                <ReviewForm productId={product.id} onAddReview={handleAddReview} />
            </div>
        </div>
    );
};

export default ProductDetail;
