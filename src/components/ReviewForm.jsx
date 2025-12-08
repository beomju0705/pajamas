import React, { useState } from 'react';
import { getCurrentUser } from '../data/mockData';

const ReviewForm = ({ productId, onAddReview }) => {
    const [rating, setRating] = useState(5);
    const [content, setContent] = useState("");
    const user = getCurrentUser();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            alert("로그인이 필요한 서비스입니다.");
            return;
        }
        if (!content.trim()) {
            alert("리뷰 내용을 입력해주세요.");
            return;
        }

        const newReview = {
            id: Date.now(),
            productId,
            userId: user.email,
            userName: user.name || "익명",
            rating: parseInt(rating),
            content,
            date: new Date().toISOString().split('T')[0]
        };

        onAddReview(newReview);
        setContent("");
        alert("리뷰가 등록되었습니다.");
    };

    return (
        <div style={{ marginTop: '30px', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
            <h4 style={{ marginTop: 0, marginBottom: '15px' }}>리뷰 작성하기</h4>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ marginRight: '10px' }}>별점:</label>
                    <select
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        style={{ padding: '5px' }}
                    >
                        <option value="5">★★★★★ (5)</option>
                        <option value="4">★★★★☆ (4)</option>
                        <option value="3">★★★☆☆ (3)</option>
                        <option value="2">★★☆☆☆ (2)</option>
                        <option value="1">★☆☆☆☆ (1)</option>
                    </select>
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={user ? "리뷰를 작성해주세요." : "로그인 후 작성 가능합니다."}
                        style={{ width: '100%', height: '80px', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                        disabled={!user}
                    />
                </div>
                <button
                    type="submit"
                    disabled={!user}
                    style={{
                        padding: '8px 16px',
                        background: user ? '#333' : '#ccc',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: user ? 'pointer' : 'not-allowed'
                    }}
                >
                    등록하기
                </button>
            </form>
        </div>
    );
};

export default ReviewForm;
