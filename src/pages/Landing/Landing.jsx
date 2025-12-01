import React from 'react'
import { Link } from 'react-router-dom'
import './Landing.scss'


function Landing() {
return (
<section className="hero container">

<div className="hero-top" style={{display:'grid', gridTemplateColumns:'1fr 420px', gap:'36px', alignItems:'center'}}>
<div>
<h1>Киношная фотография и визуальная айдентика</h1>
<p>Широкоформатные портреты, свадебная хроника и коммерческая съёмка с кинематографическим подходом.</p>
<div style={{marginTop:20}}>
<Link to="/gallery" className="btn">Посмотреть работы</Link>
<Link to="/contact" className="btn" style={{marginLeft:12}}>Заказать съёмку</Link>
</div>
</div>
<div className="card">
<img src="https://www.aaronreedphotography.com/images/xl/Royalty-2018.jpg" alt="hero" />
</div>
</div>


<section className="services" style={{marginTop:40}}>
<h2>Услуги</h2>
<div style={{display:'flex', gap:12, marginTop:12}}>
<div className="card service-card">Портрет</div>
<div className="card service-card">Свадьба</div>
<div className="card service-card">Коммерция</div>
<div className="card service-card">Животные</div>
<div className="card service-card">Мероприятие </div>
<div className="card service-card">семейный </div>
</div>
</section>



<section className="gallery-preview">
<h2>Лучшие работы</h2>
<div className="hero-gallery" style={{marginTop:12, display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:16}}>
<div className="card"><img src="https://www.viewbug.com/media/mediafiles/2014/09/12/32308121_medium.jpg" alt="sample" /></div>
<div className="card"><img src="https://photobugcommunity.com/wp-content/uploads/2023/02/Phosphilic.jpg" alt="sample" /></div>
<div className="card"><img src="https://5.imimg.com/data5/SELLER/Default/2024/3/404545417/TO/QD/MB/151208417/model-portfolio-photography-service.jpg" alt="sample" /></div>
<div className="card"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmJAg8ZkcU07jFXpq82PgDDsynAC4_LPzIFA&s" alt="sample" /></div>
</div>
</section>



<section className="testimonials" style={{marginTop:40}}>
<h2>Отзывы клиентов</h2>
<div style={{display:'flex', gap:16, marginTop:12}}>
<div className="card service-card">“Отличная работа, фотографии просто волшебные!” — Анна</div>
<div className="card service-card">“Профессиональный подход и креативные идеи.” — Сергей</div>
</div>
</section>



<section className="cta" style={{marginTop:40, textAlign:'center'}}>
<h2>Готовы к съёмке?</h2>
<Link to="/contact" className="btn" style={{marginTop:12}}>Связаться со мной</Link>
</section>
</section>
)
}


export default Landing