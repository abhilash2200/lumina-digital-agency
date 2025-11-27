import React, { useEffect, useRef } from 'react';

const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<{ x: number; y: number }[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isMovedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Trail Settings
    const trailLength = 40; // Longer tail for elegance
    const stiffness = 0.25; // Smoothness factor (lower = smoother/slower)

    // Initialize points array
    pointsRef.current = Array(trailLength).fill({ x: 0, y: 0 });

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // On first move, snap all points to mouse to prevent "flying in" from 0,0
      if (!isMovedRef.current) {
        pointsRef.current.fill({ x: e.clientX, y: e.clientY });
        isMovedRef.current = true;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    handleResize();

    let animationId: number;

    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isMovedRef.current) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      const points = pointsRef.current;
      const mouse = mouseRef.current;

      // Update Point 0 (Head) to move towards mouse
      points[0].x += (mouse.x - points[0].x) * stiffness;
      points[0].y += (mouse.y - points[0].y) * stiffness;

      // Update rest of the points to follow the previous point
      for (let i = 1; i < points.length; i++) {
        const leader = points[i - 1];
        const point = points[i];

        point.x += (leader.x - point.x) * stiffness;
        point.y += (leader.y - point.y) * stiffness;
      }

      // Draw the trail
      // We draw segments to allow tapering opacity and width
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < points.length - 1; i++) {
        const point = points[i];
        const next = points[i + 1];

        // Calculate progress (0 at head, 1 at tail)
        // We actually want the head to be fully opaque and tail to fade
        const progress = i / points.length;
        const alpha = 1 - progress; // 1 -> 0
        
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(next.x, next.y);

        // Tapering width: Start at 2px, end at 0px
        ctx.lineWidth = 2 * alpha; 
        
        // Tapering opacity
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;
        
        ctx.stroke();
      }

      // Optional: Draw a crisp white dot at the very tip for precision
      ctx.beginPath();
      ctx.arc(points[0].x, points[0].y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fill();

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[100]" />;
};

export default CursorTrail;