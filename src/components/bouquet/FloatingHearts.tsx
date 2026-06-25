import { useRef, useEffect } from 'react';
import { useScroll } from 'motion/react';

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayAmplitude: number;
  swayFrequency: number;
  swayPhase: number;
  type: 'heart' | 'sparkle' | 'dot';
  color: string;
  rotation: number;
  rotationSpeed: number;
}

export function FloatingHearts() {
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

    const colors = [
      '#fda4af', // rose-300
      '#f9a8d4', // pink-300
      '#c4b5fd', // violet-300
      '#fbbf24', // amber-400
      '#fbcfe8', // pink-200
      '#e9d5ff', // purple-200
    ];

    const particleCount = 40;
    const particles: HeartParticle[] = Array.from({ length: particleCount }).map(() => {
      const types: HeartParticle['type'][] = ['heart', 'sparkle', 'dot'];
      const typeWeights = [0.4, 0.3, 0.3];
      const rand = Math.random();
      let type: HeartParticle['type'] = 'dot';
      if (rand < typeWeights[0]) type = 'heart';
      else if (rand < typeWeights[0] + typeWeights[1]) type = 'sparkle';

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === 'heart' ? 4 + Math.random() * 8 : type === 'sparkle' ? 2 + Math.random() * 5 : 1 + Math.random() * 3,
        speedY: -(0.15 + Math.random() * 0.35),
        speedX: (Math.random() - 0.5) * 0.15,
        opacity: 0.15 + Math.random() * 0.45,
        swayAmplitude: 8 + Math.random() * 20,
        swayFrequency: 0.003 + Math.random() * 0.008,
        swayPhase: Math.random() * Math.PI * 2,
        type,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      };
    });

    const drawHeart = (c: CanvasRenderingContext2D, size: number) => {
      c.beginPath();
      const s = size;
      c.moveTo(0, -s * 0.3);
      c.bezierCurveTo(-s, -s * 1.2, -s * 1.5, s * 0.2, 0, s);
      c.bezierCurveTo(s * 1.5, s * 0.2, s, -s * 1.2, 0, -s * 0.3);
      c.closePath();
    };

    const drawSparkle = (c: CanvasRenderingContext2D, size: number) => {
      const points = 4;
      c.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? size : size * 0.3;
        const angle = (i * Math.PI) / points;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.closePath();
    };

    const drawParticle = (c: CanvasRenderingContext2D, p: HeartParticle, t: number, scrollOffset: number) => {
      c.save();

      const depthFactor = p.size * 0.08;
      const drawY = ((p.y - scrollOffset * depthFactor) % height + height) % height;
      const swayX = Math.sin(t * p.swayFrequency + p.swayPhase) * p.swayAmplitude;
      const drawX = ((p.x + swayX) % width + width) % width;

      c.translate(drawX, drawY);
      c.rotate(p.rotation);
      c.globalAlpha = p.opacity;

      if (p.type === 'heart') {
        drawHeart(c, p.size);
        c.fillStyle = p.color;
        c.fill();
      } else if (p.type === 'sparkle') {
        drawSparkle(c, p.size);
        c.fillStyle = p.color;
        c.fill();
      } else {
        const grad = c.createRadialGradient(0, 0, 0, 0, 0, p.size);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'transparent');
        c.beginPath();
        c.arc(0, 0, p.size, 0, Math.PI * 2);
        c.fillStyle = grad;
        c.fill();
      }

      c.restore();
    };

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);
      const scroll = scrollY.get();

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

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
      className="fixed inset-0 w-full h-full pointer-events-none z-15 opacity-50"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

export default FloatingHearts;
