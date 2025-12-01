import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import './Header.scss'


export default function Header({ user, setUser }) {
    const navigate = useNavigate();
  
    const handleLogout = () => {
      setUser({ isAuth: false, role: null });
      navigate('/'); // после логаута редирект на главную
    };
return (
<header className="site-header">
<div className="container header-inner">
<div className="brand">Photo+<span className="accent">.</span></div>
<nav className="nav">
<NavLink to="/">Home</NavLink>
<NavLink to="/gallery">Gallery</NavLink>
<NavLink to="/about">About</NavLink>
<NavLink to="/contact">Contact</NavLink>

{!user.isAuth && (
    <>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/register">регистрацыя</NavLink>
    </>
  )}

  {user.isAuth && (
    <>
      {user.role === "client" && <NavLink to="/client">Dashboard</NavLink>}
      {user.role === "admin" && <NavLink to="/admin">CRM</NavLink>}

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </>
  )}
</nav>


</div>
</header>
)
}