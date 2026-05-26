import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mouseX - 6 + 'px';
        dotRef.current.style.top = mouseY - 6 + 'px';
      }
    };

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      if (followerRef.current) {
        followerRef.current.style.left = followerX - 20 + 'px';
        followerRef.current.style.top = followerY - 20 + 'px';
      }
      requestAnimationFrame(animate);
    };

    const handleMouseEnterLink = () => {
      if (dotRef.current) dotRef.current.style.transform = 'scale(2)';
      if (followerRef.current) {
        followerRef.current.style.transform = 'scale(1.5)';
        followerRef.current.style.borderColor = 'rgba(200,169,110,0.8)';
      }
    };

    const handleMouseLeaveLink = () => {
      if (dotRef.current) dotRef.current.style.transform = 'scale(1)';
      if (followerRef.current) {
        followerRef.current.style.transform = 'scale(1)';
        followerRef.current.style.borderColor = 'rgba(200,169,110,0.4)';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    animate();

    const links = document.querySelectorAll('a, button, [data-cursor]');
    links.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnterLink);
      el.addEventListener('mouseleave', handleMouseLeaveLink);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor" />
      <div ref={followerRef} className="custom-cursor-follower" />
    </>
  );
};

export default CustomCursor;
