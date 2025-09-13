import React from 'react';

const photos = {
  hamburger: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c",
  lomito: "https://images.unsplash.com/photo-1606756799959-9d0c1e6b6a4e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2b3c4d",
  pizza: "https://images.unsplash.com/photo-1548365328-6b4b1c0d9b5b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3c4d5e",
  empanada: "https://images.unsplash.com/photo-1604908176991-6f7d8e5a2e3f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=4d5e6f",
  papas: "https://images.unsplash.com/photo-1543779502-1b1a1b1c1d1e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=5e6f7g",
  carlito: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=6f7g8h"
};

export default function RotiseriaLanding() {
  const menu = [
    { title: 'Hamburguesa Clásica', price: 1200, desc: 'Carne 100% vacuna, queso, lechuga, tomate y salsa casera.', img: photos.hamburger },
    { title: 'Lomito Completo', price: 2200, desc: 'Lomo, lechuga, tomate, huevo, papas opción.', img: photos.lomito },
    { title: 'Pizza Personal', price: 1500, desc: 'Masa casera, salsa, mozzarella. Variedades: jamón, muzzarella, fugazzeta.', img: photos.pizza },
    { title: 'Empanada (unidad)', price: 280, desc: 'Carne/Pollo/Jamón y queso. Opciones frita o al horno.', img: photos.empanada },
    { title: 'Papas Fritas', price: 900, desc: 'Porción grande, crocantes.', img: photos.papas },
    { title: 'Carlito', price: 1700, desc: 'Clásico Carlito con papas o ensalada.', img: photos.carlito }
  ];

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f7f7f7' }}>
      <header style={{ background: '#fff', padding: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.08)' }}>
        <div style={{maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div>
            <h1 style={{margin:0}}>Rotisería Fatto in Casa</h1>
            <p style={{margin:0, fontSize: 14, color:'#666'}}>Centro de Resistencia, Chaco</p>
          </div>
          <a href="https://wa.me/549373000000" target="_blank" rel="noreferrer" style={{background:'#25D366', color:'#fff', padding:'8px 12px', borderRadius:6, textDecoration:'none'}}>Pedir por WhatsApp</a>
        </div>
      </header>

      <main style={{ padding: '1rem', maxWidth: 1100, margin:'0 auto' }}>
        <section style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:24, alignItems:'start'}}>
          <div>
            <h2>Menú</h2>
            <p>Menú simple y contundente: hamburguesas, lomitos, empanadas, pizzas, papas fritas y Carlitos. Preparado con ingredientes seleccionados y pensado para delivery y take away.</p>

            <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:16, marginTop:16}}>
              {menu.map(item => (
                <article key={item.title} style={{background:'#fff', padding:12, borderRadius:8, boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
                  <div style={{height:120, overflow:'hidden', borderRadius:6, marginBottom:8}}>
                    <img src={item.img} alt={item.title} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
                  </div>
                  <h4 style={{margin:'4px 0'}}>{item.title}</h4>
                  <p style={{margin:'4px 0', color:'#666', fontSize:13}}>{item.desc}</p>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:8}}>
                    <div style={{fontWeight:700}}>${item.price.toLocaleString()}</div>
                    <a href="https://wa.me/549373000000" target="_blank" rel="noreferrer" style={{background:'#25D366', color:'#fff', padding:'6px 10px', borderRadius:6, textDecoration:'none', fontSize:13}}>Pedir</a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside style={{background:'#fff', padding:12, borderRadius:8, boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
            <h3>Promos</h3>
            <div style={{marginTop:8}}>
              <div style={{marginBottom:8}}><strong>Combo Familiar</strong><div style={{fontSize:13,color:'#666'}}>2 pizzas medianas + papas grandes + 2 bebidas</div><div style={{fontWeight:700, marginTop:6}}>$4.500</div></div>
              <div style={{marginBottom:8}}><strong>Martes de lomito 2x1</strong><div style={{fontSize:13,color:'#666'}}>Lomitos comprando uno, llevás el segundo gratis (solo take away)</div></div>
            </div>

            <div style={{borderTop:'1px solid #eee', marginTop:12, paddingTop:12}}>
              <h4>Horarios</h4>
              <div style={{fontSize:13, color:'#666'}}>Lunes a Domingo: 11:00 - 22:30</div>
              <div style={{marginTop:8}}>
                <h4>Contacto</h4>
                <div style={{fontSize:13}}><a href="https://wa.me/549373000000" target="_blank" rel="noreferrer">WhatsApp: +54 9 373 XXXXXX</a></div>
                <div style={{fontSize:13, color:'#666', marginTop:6}}>Dirección: Centro de Resistencia, Chaco</div>
              </div>
            </div>
          </aside>
        </section>

        <section style={{marginTop:24}}>
          <h3>Galería</h3>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginTop:12}}>
            <img src={photos.hamburger} alt="foto1" style={{width:'100%', height:140, objectFit:'cover', borderRadius:8}}/>
            <img src={photos.papas} alt="foto2" style={{width:'100%', height:140, objectFit:'cover', borderRadius:8}}/>
            <img src={photos.pizza} alt="foto3" style={{width:'100%', height:140, objectFit:'cover', borderRadius:8}}/>
            <img src={photos.empanada} alt="foto4" style={{width:'100%', height:140, objectFit:'cover', borderRadius:8}}/>
          </div>
        </section>

        <section style={{marginTop:24}}>
          <h3>Ubicación</h3>
          <div style={{marginTop:8, background:'#fff', padding:12, borderRadius:8}}>
            <iframe title="mapa" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d..." style={{width:'100%', height:240, border:0}}/>
          </div>
        </section>
      </main>

      <footer style={{background:'#fff', padding:12, marginTop:24, textAlign:'center'}}>
        © {new Date().getFullYear()} Fatto in Casa — Hecho en Resistencia, Chaco
      </footer>
    </div>
  );
}
