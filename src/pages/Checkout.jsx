import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('pajamas_cart')) || [];
        if (items.length === 0) {
            alert("장바구니가 비어있습니다.");
            navigate('/');
        }
        setCartItems(items);
    }, [navigate]);

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const orderData = {
            user_email: 'guest', // Replace with actual user email if logged in
            total_amount: calculateTotal(),
            address: formData.address,
            phone: formData.phone,
            items: cartItems
        };

        try {
            const response = await axios.post('http://localhost:8081/api/pajamas/orders', orderData);
            if (response.data.success) {
                alert(`주문이 완료되었습니다! 주문번호: ${response.data.orderId}`);
                localStorage.removeItem('pajamas_cart');
                navigate('/');
            } else {
                alert('주문 처리에 실패했습니다.');
            }
        } catch (error) {
            console.error('Order submission error:', error);
            alert('서버 오류가 발생했습니다.');
        }
    };

    return (
        <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '30px' }}>주문/결제</h2>

            <div style={{ marginBottom: '30px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
                <h3 style={{ marginTop: 0 }}>주문 상품</h3>
                {cartItems.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <span>{item.name} x {item.quantity}</span>
                        <span>₩{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                ))}
                <div style={{ borderTop: '1px solid #ddd', marginTop: '10px', paddingTop: '10px', fontWeight: 'bold', textAlign: 'right' }}>
                    총 결제금액: ₩{calculateTotal().toLocaleString()}
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <h3 style={{ marginBottom: '15px' }}>배송지 정보</h3>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>이름</label>
                    <input required name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>주소</label>
                    <input required name="address" value={formData.address} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '30px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>연락처</label>
                    <input required name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
                </div>

                <h3 style={{ marginBottom: '15px' }}>결제 정보</h3>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>카드 번호</label>
                    <input required name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="0000-0000-0000-0000" style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>유효기간</label>
                        <input required name="expiry" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" style={{ width: '100%', padding: '8px' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>CVC</label>
                        <input required name="cvc" value={formData.cvc} onChange={handleChange} placeholder="123" style={{ width: '100%', padding: '8px' }} />
                    </div>
                </div>

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '15px',
                        background: '#000',
                        color: '#fff',
                        border: 'none',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    결제하기
                </button>
            </form>
        </div>
    );
};

export default Checkout;
