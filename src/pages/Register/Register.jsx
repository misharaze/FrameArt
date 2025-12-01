import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Register.scss'


function Register({ setUser }) {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [role, setRole] = useState('client')
const navigate = useNavigate()


const handleSubmit = (e) => {
e.preventDefault()
// Mock registration — сразу авторизуем пользователя
setUser({ isAuth: true, role })
if (role === 'admin') navigate('/admin')
else navigate('/client')
}


return (
<section className="auth-container">
<h1>регистрацыя</h1>
<form onSubmit={handleSubmit}>
<input type="email" placeholder="почта" value={email} onChange={e => setEmail(e.target.value)} required />
<input type="password" placeholder="пароль" value={password} onChange={e => setPassword(e.target.value)} required />
<select value={role} onChange={e => setRole(e.target.value)}>
<option value="client">Client</option>
<option value="admin">Admin</option>
</select>
<button type="submit" className="btn">создать аккаунт</button>
</form>
<p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
</section>
)
}


export default Register