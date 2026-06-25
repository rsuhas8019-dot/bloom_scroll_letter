import { useRef, useEffect } from 'react';
import { useScroll } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  blur: number;
  swayAmplitude: number;
  swayFrequency: number;
  swayPhase: number;
  color: string;
}

export function UnderwaterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);
    resize();

    // Premium romantic bokeh colors (rose gold, soft violet, champagne, blush)
    const colors = [
      '255, 245, 235', // Warm white
      '255, 228, 204', // Champagne
      '255, 182, 193', // Light pink
      '221, 160, 221', // Plum / violet
      '255, 215, 0',   // Gold shimmer
      '255, 255, 255'  // Pure white
    ];

    const particleCount = 75;
    const particles: Particle[] = Array.from({ length: particleCount }).map(() => {
      const zIndex = Math.random(); // 0 to 1, determines size and blur
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.5 + zIndex * 4, // 0.5px to 4.5px
        speedY: -(0.1 + Math.random() * 0.3) * (zIndex * 0.5 + 0.5), // drift up slowly
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: 0.1 + Math.random() * 0.6,
        blur: (1 - zIndex) * 3, // Smaller particles (farther) are blurrier
        swayAmplitude: 5 + Math.random() * 15,
        swayFrequency: 0.005 + Math.random() * 0.01,
        swayPhase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    const drawParticle = (c: CanvasRenderingContext2D, p: Particle, t: number, scrollOffset: number) => {
      c.save();
      
      // Parallax effect: closer (larger) particles move faster with scroll
      const depthFactor = p.size * 0.15;
      const drawY = ((p.y - scrollOffset * depthFactor) % height + height) % height;
      
      const swayX = Math.sin(t * p.swayFrequency + p.swayPhase) * p.swayAmplitude;
      const drawX = ((p.x + swayX) % width + width) % width;

      c.translate(drawX, drawY);

      // Create realistic bokeh glow
      const grad = c.createRadialGradient(0, 0, 0, 0, 0, p.size);
      grad.addColorStop(0, `rgba(${p.color}, ${p.opacity})`);
      grad.addColorStop(0.4, `rgba(${p.color}, ${p.opacity * 0.8})`);
      grad.addColorStop(1, `rgba(${p.color}, 0)`);

      c.beginPath();
      c.arc(0, 0, p.size, 0, Math.PI * 2);
      c.fillStyle = grad;
      
      c.fill();
      c.restore();
    };

    const render = () => {
      time += 1;
      
      ctx.clearRect(0, 0, width, height);

      const scroll = scrollY.get();

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        
        if (p.y < -50) p.y = height + 50;
        if (p.y > height + 50) p.y = -50;
        if (p.x < -50) p.x = width + 50;
        if (p.x > width + 50) p.x = -50;

        drawParticle(ctx, p, time, scroll);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [scrollY]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-10 opacity-70"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

export default UnderwaterCanvas;
