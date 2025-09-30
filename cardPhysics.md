Core Physics System
Mouse Tracking State
javascriptconst cardState = {
  mouseX: 0,
  mouseY: 0,
  cardCenterX: 0,
  cardCenterY: 0,
  isHovering: false,
  currentRotateX: 0,
  currentRotateY: 0,
  currentShineX: 50,
  currentShineY: 50
}
Critical Calculations
1. Normalized Cursor Position (-1 to 1 range)
javascript// Get card bounding rect
const rect = card.getBoundingClientRect();
cardState.cardCenterX = rect.left + rect.width / 2;
cardState.cardCenterY = rect.top + rect.height / 2;

// Normalize mouse position relative to card center
const normalizedX = (mouseX - cardState.cardCenterX) / (rect.width / 2);
const normalizedY = (mouseY - cardState.cardCenterY) / (rect.height / 2);
2. 3D Rotation Transform
javascript// Max tilt angles (degrees)
const MAX_TILT = 15;

// Invert Y for natural tilt direction
const rotateY = normalizedX * MAX_TILT;  // Left/right tilt
const rotateX = -normalizedY * MAX_TILT; // Up/down tilt (inverted)

card.style.transform = `
  perspective(1200px)
  rotateX(${rotateX}deg)
  rotateY(${rotateY}deg)
  translateZ(0)
  scale(${isHovering ? 1.02 : 1})
`;
3. Shine/Highlight Effect
javascript// Convert normalized position to percentage (0-100%)
const shineX = ((normalizedX + 1) / 2) * 100;
const shineY = ((normalizedY + 1) / 2) * 100;

// Apply as CSS custom properties
card.style.setProperty('--shine-x', `${shineX}%`);
card.style.setProperty('--shine-y', `${shineY}%`);
card.style.setProperty('--shine-opacity', isHovering ? 0.6 : 0);
4. Shadow Depth Calculation
javascript// Shadow moves opposite to tilt for depth effect
const shadowX = -normalizedX * 20; // px offset
const shadowY = normalizedY * 30 + 20; // Base 20px + dynamic
const shadowBlur = 40 + Math.abs(normalizedY) * 20; // More blur when tilted

card.style.setProperty('--shadow-x', `${shadowX}px`);
card.style.setProperty('--shadow-y', `${shadowY}px`);
card.style.setProperty('--shadow-blur', `${shadowBlur}px`);
Animation Smoothing
RequestAnimationFrame Loop
javascriptlet rafId = null;

function updateCardPhysics() {
  // Lerp (linear interpolation) for smooth motion
  const LERP_FACTOR = 0.15;
  
  cardState.currentRotateX += (targetRotateX - cardState.currentRotateX) * LERP_FACTOR;
  cardState.currentRotateY += (targetRotateY - cardState.currentRotateY) * LERP_FACTOR;
  
  // Apply interpolated values
  card.style.transform = `
    perspective(1200px)
    rotateX(${cardState.currentRotateX}deg)
    rotateY(${cardState.currentRotateY}deg)
  `;
  
  rafId = requestAnimationFrame(updateCardPhysics);
}
Reset on Mouse Leave
javascriptcard.addEventListener('mouseleave', () => {
  cardState.isHovering = false;
  
  // Smooth return to neutral position
  card.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  
  // Reset shine
  card.style.setProperty('--shine-opacity', 0);
  
  // Remove transition after animation completes
  setTimeout(() => {
    card.style.transition = 'none';
  }, 600);
});
CSS Variables Architecture
css.card-wrapper {
  /* Physics-driven properties */
  --shine-x: 50%;
  --shine-y: 50%;
  --shine-opacity: 0;
  --shadow-x: 0px;
  --shadow-y: 20px;
  --shadow-blur: 40px;
  --light-angle: 45deg; /* Derived from cursor angle */
  
  /* Apply to visual layers */
  filter: drop-shadow(
    var(--shadow-x) 
    var(--shadow-y) 
    var(--shadow-blur) 
    rgba(0,0,0,0.3)
  );
}

.card-wrapper::before {
  /* Shine gradient follows cursor */
  background: radial-gradient(
    ellipse at var(--shine-x) var(--shine-y),
    rgba(255,255,255, var(--shine-opacity)) 0%,
    transparent 80%
  );
}
Performance Optimizations
1. GPU Acceleration
css.card-wrapper {
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform;
}
2. Throttled Updates
javascriptlet lastUpdate = 0;
const THROTTLE_MS = 16; // ~60fps

function onMouseMove(e) {
  const now = Date.now();
  if (now - lastUpdate < THROTTLE_MS) return;
  lastUpdate = now;
  
  // Calculate physics...
}
3. Intersection Observer (Only update visible cards)
javascriptconst observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.addEventListener('mousemove', onMouseMove);
    } else {
      entry.target.removeEventListener('mousemove', onMouseMove);
    }
  });
});
Edge Cases to Handle

Rapid mouse exit: Add debounce to prevent jitter
Touch devices: Disable tilt, keep shine via touch position
Reduced motion preference: Disable all physics

javascriptif (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  return; // Skip all physics calculations
}
Mathematical Relationships
Mouse Position → Normalized Coords → Multiple Effects:
  ├─ X-axis (-1 to 1) → rotateY (card tilt left/right)
  ├─ Y-axis (-1 to 1) → rotateX (card tilt up/down, inverted)
  ├─ Distance from center → shine intensity
  ├─ Angle from center → light streak direction
  └─ Opposite vector → shadow offset
Implementation Checklist

 Track mouse position relative to card center
 Calculate normalized coordinates (-1 to 1)
 Apply inverse Y-axis for natural tilt
 Lerp rotation values for smoothness
 Update CSS custom properties each frame
 Reset smoothly on mouse leave
 Add GPU acceleration hints
 Throttle updates to 60fps
 Handle reduced motion preference
 Test touch device fallback

Critical: The shine and shadow move in opposite directions to create depth illusion. Rotation axes are inverted on Y so tilting follows cursor naturally.