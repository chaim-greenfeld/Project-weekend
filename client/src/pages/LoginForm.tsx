import React, { useState, type FormEvent } from 'react';
import { login } from '../api/authApi';
import { useNavigate } from 'react-router';


import TextField from '../components/forms/text-field';

interface LoginFormData {
    agentCode: string;
    password: string;
}

const LoginForm: React.FC = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<LoginFormData>({
        agentCode: '',
        password: '',
    });

    const [message, setMessage] = useState('');
    const [userData, setUserData] = useState<any>(null);
    const [error, setError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault();

        try {
            setError("")
            setMessage("")
            setUserData(null)

            const data = await login(formData.agentCode, formData.password)

            console.log("data:", data.user.role)

            setMessage(data.msg)
            setUserData(data.user)
            if (data.user.role === "admin"){
                navigate('/adminPage');
            }
            if (data.user.role === "agent") {
                navigate('/agentPage')
            }

            setTimeout(() => {
                setMessage('');
                setUserData(null);
            }, 5000);
        } catch (err: any) {
            setError(err.message || 'login failed');

            setTimeout(() => {
                setError('');
            }, 5000);
        }


    };

    return (
        <>

            <form onSubmit={handleSubmit}>
                
                <TextField
                    id='agentCode'
                    label='agentCode'
                    name="agentCode"
                    placeholder="Enter agentCode"
                    value={formData.agentCode}
                    onChange={handleInputChange}
                    required
                />
                <TextField
                    id='password'
                    label='Password'
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                />
                <button type="submit" >Login</button>
            </form>
            {message && <p>{message}</p>}
            {userData && <p>fullName: {userData.fullname} id: {userData.id} role: {userData.role}</p>}
            {error && <p>{error}</p>}
        </>
    );
};

export default LoginForm;