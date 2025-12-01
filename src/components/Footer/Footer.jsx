import React from 'react'
import './Footer.scss'


export default function Footer(){
return (
<footer className="site-footer">
<div className="container footer-inner">
<div className="col brand-col">
<div className="logo">Photo+<span className="dot">.</span></div>
<p className="tag">Киношная фотография · Рекламные кампании · Портреты</p>
</div>


<div className="col links-col">
<h4>Навигация</h4>
<ul>
<li><a href="/">Home</a></li>
<li><a href="/gallery">Gallery</a></li>
<li><a href="/about">About</a></li>
<li><a href="/contact">Contact</a></li>
</ul>
</div>


<div className="col contact-col">
<h4>Контакты</h4>
<p>hello@иван.photo</p>
<p>+7 (900) 000-00-00</p>
<div className="socials">
<a aria-label="instagram" href="#">IG</a>
<a aria-label="Facebook" href="#">FB</a>
<a aria-label="Twitter" href="#">TW</a>
</div>
</div>


<div className="col newsletter-col">
<h4>Рассылка</h4>
<form className="newsletter" onSubmit={(e)=>e.preventDefault()}>
<input placeholder="Email" />
<button className="btn">Subscribe</button>
</form>
</div>
</div>


<div className="footer-bottom">
<div className="container">
<div className="left">© {new Date().getFullYear()} Photo+ — All rights reserved.</div>
<div className="right">Designed with <span className="heart">❤</span></div>
</div>
</div>


<button className="back-to-top" onClick={()=>window.scrollTo({top:0, behavior:'smooth'})}>↑</button>
</footer>
)
}