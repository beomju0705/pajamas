import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PajamaList = () => {
    const [pajamasList, setPajamas] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8080/api/pajamas')
            .then(res => console.log(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h1>파자마 상품목록</h1>
            <ul>
                {pajamasList.map(item => (
                    <li key={item.id}>{item.name} - {item.price}원</li>
                ))}
            </ul>
        </div>
    );
}

export default PajamaList;