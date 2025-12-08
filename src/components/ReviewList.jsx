import React from 'react';

const ReviewList = ({ reviews }) => {
    if (reviews.length === 0) {
        return <div style={{ padding: '20px', textAlign: 'center', color: '#888' }}>아직 리뷰가 없습니다. 첫 리뷰를 작성해보세요!</div>;
    }

    return (
        <div>
            {reviews.map((review) => (
                <div key={review.id} style={{ borderBottom: '1px solid #eee', padding: '15px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <span style={{ fontWeight: 'bold' }}>{review.userName}</span>
                        <span style={{ color: '#888', fontSize: '14px' }}>{review.date}</span>
                    </div>
                    <div style={{ color: '#f39c12', marginBottom: '8px' }}>
                        {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                    </div>
                    <p style={{ margin: 0, lineHeight: '1.5' }}>{review.content}</p>
                </div>
            ))}
        </div>
    );
};

export default ReviewList;
