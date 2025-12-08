import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CustomService = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        category: 'general',
        content: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.content) {
            alert('제목과 내용을 입력해주세요.');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8081/api/pajamas/inquiry', formData);
            if (response.data.success) {
                alert('문의가 등록되었습니다.');
                navigate('/');
            } else {
                alert('문의 등록에 실패했습니다.');
            }
        } catch (error) {
            console.error('Error submitting inquiry:', error);
            alert('서버 오류가 발생했습니다.');
        }
    };

    return (
        <div className="page-container">
            <div className="titleWrap">
                고객센터
            </div>
            <div className="contentWrap">
                <div className="inputTitle">문의 유형</div>
                <div className="inputWrap">
                    <select
                        className="input"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="general">일반 문의</option>
                        <option value="product">상품 문의</option>
                        <option value="delivery">배송 문의</option>
                        <option value="refund">반품/교환 문의</option>
                    </select>
                </div>

                <div className="inputTitle">제목</div>
                <div className="inputWrap">
                    <input
                        className="input"
                        type="text"
                        name="title"
                        placeholder="제목을 입력해주세요"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                <div className="inputTitle">내용</div>
                <div className="inputWrap" style={{ height: '200px' }}>
                    <textarea
                        className="input"
                        style={{ height: '100%', resize: 'none' }}
                        name="content"
                        placeholder="문의 내용을 입력해주세요"
                        value={formData.content}
                        onChange={handleChange}
                    />
                </div>

                <div style={{ marginTop: '20px' }}>
                    <button className="bottomButton" onClick={handleSubmit}>
                        문의하기
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CustomService;