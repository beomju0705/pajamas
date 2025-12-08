import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../data/mockData';

const Header = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    // 로그인 상태 확인 (경로 변경 시마다 체크)
    useEffect(() => {
        const currentUser = getCurrentUser();
        setUser(currentUser);
    }, [location]);

    // 로그아웃 처리
    const handleLogout = () => {
        logoutUser();
        setUser(null);
        alert("로그아웃 되었습니다.");
        navigate('/');
    };

    return (
        <>
            <div className='header-container'>
                <div className="header-wrap">
                    <div className="header-left-wrap">
                        <Link
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                textDecoration: 'none',
                                color: 'pink',
                                fontSize: '30px',
                                fontWeight: 'bold'
                            }}
                            to="/"
                        >
                            ApnoS
                        </Link>

                        <ul style={{
                            display: 'flex',
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            marginLeft: '40px',
                            alignItems: 'center'
                        }}>
                            <li><Link className="header-nav-item" to="/woman">WOMAN</Link></li>
                            <li><Link className="header-nav-item" to="/man">MAN</Link></li>
                            <li><Link className="header-nav-item" to="/kids">KIDS</Link></li>
                            <li><Link className="header-nav-item" to="/couple">COUPLE</Link></li>
                            <li><Link className="header-nav-item" to="/custom">고객센터</Link></li>
                        </ul>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        {user ? (
                            <>
                                <span style={{ fontSize: '14px' }}><b>{user.name}</b>님</span>
                                <button
                                    onClick={handleLogout}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        color: '#555',
                                        fontSize: '14px'
                                    }}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link className="header-nav-item" to="/login">Login</Link>
                        )}
                        <Link to="/cart" style={{ textDecoration: 'none', color: '#333', fontSize: '14px' }}>
                            Cart
                        </Link>
                    </div>
                </div>
            </div>
            <hr style={{ margin: 5, border: '1px solid #ccc' }} />
        </>
    );
}

export default Header;