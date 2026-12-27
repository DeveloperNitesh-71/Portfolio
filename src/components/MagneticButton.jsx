import { useRef } from 'react';

export default function MagneticButton({
  as: Tag = 'a',
  strength = 0.25,
  className = '',
  children,
  onClick,
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <Tag
      ref={ref}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Tag>
  );
}
