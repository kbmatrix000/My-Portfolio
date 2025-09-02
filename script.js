
    // PARTICLES (soft, aesthetic, no harsh neon)
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let w, h, particles;

    function resize(){ w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
    addEventListener('resize', resize); resize();

    function init(){
      const count = Math.min(120, Math.floor(w*h/18000));
      particles = Array.from({length: count}, () => ({
        x: Math.random()*w,
        y: Math.random()*h,
        r: Math.random()*2 + 0.5,
        a: Math.random()*Math.PI*2,
        s: Math.random()*0.6 + 0.2,
      }));
    }
    init();

    function draw(){
      ctx.clearRect(0,0,w,h);
      // subtle gradient tint
      const g = ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'rgba(125,211,252,0.06)');
      g.addColorStop(1,'rgba(167,139,250,0.06)');
      ctx.fillStyle = g; ctx.fillRect(0,0,w,h);

      // lines
      ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(255,255,255,0.08)';

      for (let i=0;i<particles.length;i++){
        const p = particles[i];
        p.x += Math.cos(p.a)*p.s; p.y += Math.sin(p.a)*p.s;
        p.a += (Math.random()-0.5)*0.05;
        if (p.x<0) p.x=w; if (p.x>w) p.x=0; if (p.y<0) p.y=h; if (p.y>h) p.y=0;
      }

      for (let i=0;i<particles.length;i++){
        for (let j=i+1;j<particles.length;j++){
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx,dy);
          if (dist < 110){
            ctx.globalAlpha = 1 - dist/130;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      for (const p of particles){
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*2.5);
        grad.addColorStop(0, 'rgba(125,211,252,0.9)');
        grad.addColorStop(1, 'rgba(125,211,252,0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r*2.5, 0, Math.PI*2); ctx.fill();
      }

      requestAnimationFrame(draw);
    }
    draw();

    // REVEAL on scroll
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} });
    }, { threshold: .15 });
    els.forEach(el=>io.observe(el));
