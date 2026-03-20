import { motion } from 'framer-motion';

export default function Page() {
  return (
    <div className="container">
      <section className="center" style={{marginBottom: '40px'}}>
        <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} style={{fontSize:'48px', marginBottom:'10px'}}>
          Jeremiah Supreme
        </motion.h1>
        <p style={{opacity:0.7}}>Creative Artist • Model • Music Visionary • Digital Creator</p>
        <div style={{marginTop:'20px'}}>
          <a href="mailto:jeremiahsupreme@gmail.com" className="btn">Hire Me</a>
          <a href="#" className="btn secondary">Shop Merch</a>
        </div>
      </section>

      <section className="card" style={{marginBottom:'24px'}}>
        <h2>About Me</h2>
        <p style={{opacity:0.7}}>
          I create experiences through music, visuals, and fashion. My work blends alternative R&B, high-fashion aesthetics, and cinematic storytelling.
        </p>
      </section>

      <section className="grid grid-3" style={{marginBottom:'24px'}}>
        {['Modeling','Music Creation','Brand Collaborations'].map((s)=>(
          <div key={s} className="card">
            <h3>{s}</h3>
            <p style={{opacity:0.7}}>High-quality creative services tailored to your vision.</p>
          </div>
        ))}
      </section>

      <section style={{marginBottom:'24px'}}>
        <h2>Portfolio</h2>
        <div className="grid grid-3">
          <div className="portfolio-box"></div>
          <div className="portfolio-box"></div>
          <div className="portfolio-box"></div>
        </div>
      </section>

      <section className="center" style={{marginBottom:'24px'}}>
        <h2>Connect</h2>
        <p style={{opacity:0.7}}>Instagram: @jeremiahsupreme</p>
        <p style={{opacity:0.7}}>Email: jeremiahsupreme@gmail.com</p>
      </section>

      <section className="center">
        <h2 style={{fontSize:'28px'}}>Let’s Create Something Legendary</h2>
        <a href="mailto:jeremiahsupreme@gmail.com" className="btn">Work With Me</a>
      </section>
    </div>
  );
}
