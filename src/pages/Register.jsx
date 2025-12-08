import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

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

    const handleName = (e) => {
        setName(e.target.value);
    };

    const onClickConfirmButton = async () => {
        try {
            const response = await axios.post('/api/pajamas/register', {
                email,
                password,
                name
            });

            if (response.data.success) {
                alert('회원가입 성공! 로그인해주세요.');
                navigate('/login');
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error('회원가입 에러', error);
            alert('회원가입 중 오류가 발생했습니다.');
        }
    };

    useEffect(() => {
        if (emailValid && pwValid && name.length > 0) {
            setNotAllow(false);
            return;
        }
        setNotAllow(true);
    }, [emailValid, pwValid, name]);

    return (
        <div className='page'>
            <div className='titleWrap'>
                회원가입
            </div>
            <div className='contentWrap'>
                <div className='inputTitle'>이름</div>
                <div className='inputWrap'>
                    <input
                        type='text'
                        className='input'
                        placeholder='이름을 입력해주세요'
                        value={name}
                        onChange={handleName}
                    />
                </div>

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
                    가입하기
                </button>
            </div>
        </div>
    );
}

export default Register;
