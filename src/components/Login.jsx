import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [emailValid, setEmailValid] = useState(false);
    const [pwValid, setPwValid] = useState(false);
    const [notAllow, setNotAllow] = useState(true);

    const handleEmail = (e) => {
        setEmail(e.target.value);
        const regex =
            /^(([^<>()\[\].,;:\s@"]+(\.[^<>()\[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/i;
        if (regex.test(e.target.value)) {
            setEmailValid(true);
        } else {
            setEmailValid(false);
        }
    };

    const handlePw = (e) => {
        setPassword(e.target.value);
        const regex =
            /^(?=.*[a-zA-z])(?=.*[0-9])(?=.*[$`~!@$!%*#^?&\\(\\)\-_=+])(?!.*[^a-zA-z0-9$`~!@$!%*#^?&\\(\\)\-_=+]).{8,20}$/;
        if (regex.test(e.target.value)) {
            setPwValid(true);
        } else {
            setPwValid(false);
        }
    };

    const onClickConfirmButton = async () => {
        try {
            const response = await axios.post('/api/pajamas/login', {
                email: email,
                password: password
            });

            if (response.data.success) {
                alert('로그인 성공');
                // Store user info for Header to use
                localStorage.setItem('pajamas_current_user', JSON.stringify(response.data.user));
                window.location.href = '/';
            } else {
                alert('이메일 또는 비밀번호가 올바르지 않습니다.');
            }
        } catch (error) {
            console.error('로그인 에러', error);
            alert('로그인 중 오류가 발생했습니다.');
        }
    };

    useEffect(() => {
        if (emailValid && pwValid) {
            setNotAllow(false);
            return;
        }
        setNotAllow(true);
    }, [emailValid, pwValid]);

    return (
        <div className='page'>
            <div className='titleWrap'>
                이메일과 비밀번호를 입력해주세요.
            </div>
            <div className='contentWrap'>
                <div className='inputTitle'>이메일주소</div>
                <div className='inputWrap'>
                    <input
                        type='text'
                        className='input'
                        placeholder='test@gmail.com'
                        value={email}
                        onChange={handleEmail}
                    />
                </div>
                <div className='errorMessageWrap'>
                    {
                        !emailValid && email.length > 0 && (
                            <div>올바른 이메일을 입력해주세요.</div>
                        )
                    }
                </div>
                <div className='inputTitle'>비밀번호</div>
                <div className='inputWrap'>
                    <input
                        type='password'
                        className='input'
                        placeholder='영문, 숫자, 특수문자 포함 8자 이상'
                        value={password}
                        onChange={handlePw} />
                </div>
                <div className='errorMessageWrap'>
                    {
                        !pwValid && password.length > 0 && (
                            <div>영문, 숫자, 특수문자 포함 8자 이상 입력해주세요.</div>
                        )
                    }
                </div>
            </div>
            <div>
                <button onClick={onClickConfirmButton} disabled={notAllow} className='bottomButton'>
                    확인
                </button>
            </div>
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <button
                    onClick={() => navigate('/register')}
                    style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', textDecoration: 'underline' }}
                >
                    회원가입 하러가기
                </button>
            </div>
        </div>
    );
}

export default Login;