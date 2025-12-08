import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('pajamas_cart')) || [];
        setCartItems(items);
    }, []);

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity < 1) return;
        const updatedItems = cartItems.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
        );
        setCartItems(updatedItems);
        localStorage.setItem('pajamas_cart', JSON.stringify(updatedItems));
    };

    const removeItem = (id) => {
        const updatedItems = cartItems.filter(item => item.id !== id);
        setCartItems(updatedItems);
        localStorage.setItem('pajamas_cart', JSON.stringify(updatedItems));
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    if (cartItems.length === 0) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <h2>장바구니가 비어있습니다.</h2>
                <button
                    onClick={() => navigate('/')}
                    style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}
                >
                    쇼핑하러 가기
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '30px' }}>장바구니</h2>
            <div style={{ borderTop: '1px solid #333' }}>
                {cartItems.map(item => (
                    <div key={item.id} style={{ display: 'flex', padding: '20px 0', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                        <img src={item.image} alt={item.name} style={{ width: '80px', height: '100px', objectFit: 'cover', marginRight: '20px' }} />
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '16px', margin: '0 0 5px' }}>{item.name}</h3>
                            <p style={{ margin: 0, color: '#888' }}>₩{item.price.toLocaleString()}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', marginRight: '30px' }}>
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                            <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                        <div style={{ fontWeight: 'bold', marginRight: '20px', width: '100px', textAlign: 'right' }}>
                            ₩{(item.price * item.quantity).toLocaleString()}
                        </div>
                        <button onClick={() => removeItem(item.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>삭제</button>
                    </div>
                ))}
            </div>
            <div style={{ marginTop: '30px', textAlign: 'right' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
                    총 결제금액: ₩{calculateTotal().toLocaleString()}
                </div>
                <button
                    onClick={() => navigate('/checkout')}
                    style={{
                        padding: '15px 40px',
                        background: '#000',
                        color: '#fff',
                        border: 'none',
                        fontSize: '18px',
                        cursor: 'pointer'
                    }}
                >
                    주문하기
                </button>
            </div>
        </div>
    );
};

export default Cart;
