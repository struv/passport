UPDATED DESIGN SYSTEM
I want to update the visual aesthetic to be more premium and distinctive. Apply this design language to the entire app:
Color System (HSL-based theming)
css/* Master hue control - default 234 (blue-purple) */
--hue: 234;
--surface-1: hsl(var(--hue), 80%, 95%); /* lightest backgrounds */
--surface-2: hsl(var(--hue), 70%, 92%); /* patterns/headers */
--surface-3: hsl(var(--hue), 60%, 85%); /* darker surfaces */
--border-light: hsl(var(--hue), 50%, 75%);
--border-dark: hsl(var(--hue), 40%, 40%);
--accent: hsl(var(--hue), 60%, 45%);
--primary: hsl(var(--hue), 70%, 40%);
--text-primary: hsl(var(--hue), 65%, 31%);
Card Design System
All major cards (visit cards, vaccine cards, dashboard cards) should use this structure:
css.passport-card {
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.4);
  box-shadow: 
    0px 4px 8px rgba(0, 0, 0, 0.2),
    0px 6px 12px rgba(0, 0, 0, 0.16),
    0px 10px 20px rgba(0, 0, 0, 0.12);
}

/* Inner vignette effect */
.card-vignette {
  box-shadow: 
    -1px -1px 6px rgba(0, 0, 0, 0.4) inset,
    1px 1px 3px rgba(157, 157, 157, 0.4) inset;
}
3D Card Interactions
Apply to interactive cards (visit cards, vaccine cards):
css.card-3d {
  perspective: 1200px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-3d:hover {
  transform: 
    perspective(1200px) 
    rotateX(2deg) 
    rotateY(-2deg) 
    translateY(-8px);
}

/* Shine effect on hover */
.card-shine {
  position: relative;
  overflow: hidden;
}

.card-shine::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
    circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    rgba(255, 255, 255, 0.3),
    transparent 50%
  );
  opacity: 0;
  transition: opacity 0.3s;
}

.card-shine:hover::after {
  opacity: 1;
}
Background Patterns
Apply subtle patterns to headers and background sections:
css.pattern-dots {
  background-image: url("data:image/svg+xml,%3Csvg width='4' height='4' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='rgba(0,0,0,0.1)'/%3E%3C/svg%3E");
  background-size: 8px 8px;
}

.pattern-plus {
  background-image: url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 0v20M0 10h20' stroke='rgba(0,0,0,0.05)' stroke-width='1'/%3E%3C/svg%3E");
}
Typography Enhancements
css/* Premium text styling */
.text-premium {
  font-weight: 600;
  letter-spacing: 0.02em;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

/* Engraved plaque effect for important labels */
.text-engraved {
  color: var(--text-primary);
  text-shadow: 
    0 1px 0 rgba(255, 255, 255, 0.5),
    0 -1px 0 rgba(0, 0, 0, 0.3);
}

/* Stroked text for headers */
.text-stroked {
  -webkit-text-stroke: 2px var(--border-dark);
  paint-order: stroke fill;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}
Button Enhancements
css.button-premium {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, var(--accent), var(--primary));
  border: 2px solid var(--border-light);
  border-radius: 12px;
  padding: 12px 24px;
  color: white;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.button-premium:hover {
  transform: translateY(-2px);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
Progress Indicators
Enhance the circular progress with metallic gradient:
css.progress-circle {
  background: conic-gradient(
    from 0deg,
    var(--accent) 0%,
    var(--accent) var(--progress),
    var(--surface-2) var(--progress)
  );
  border: 3px solid var(--border-light);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.15),
    inset 0 2px 4px rgba(0, 0, 0, 0.1);
}
Status Badges
css.badge-completed {
  background: linear-gradient(135deg, #10b981, #059669);
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
}

.badge-pending {
  background: rgba(156, 163, 175, 0.2);
  border: 2px solid var(--border-light);
  backdrop-filter: blur(10px);
}
Animated Float Effect
Apply to feature cards on dashboard:
css@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.float-animation {
  animation: float 3s ease-in-out infinite;
}
Passport Cover Design
Update the passport cover/landing page with premium aesthetic:
css.passport-cover {
  background: linear-gradient(
    135deg,
    hsl(var(--hue), 80%, 25%),
    hsl(var(--hue), 70%, 35%)
  );
  border: 3px solid hsl(var(--hue), 60%, 45%);
  box-shadow: 
    0 8px 24px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    inset 0 -1px 0 rgba(0, 0, 0, 0.3);
}
Implementation Notes:

Apply .passport-card to all visit cards, vaccine cards, and info cards
Use .card-3d on interactive elements
Add .pattern-dots or .pattern-plus to header sections
Apply .button-premium to all primary action buttons
Use .text-engraved for section labels and important headings
Implement .float-animation on dashboard feature cards
All transitions should use cubic-bezier(0.4, 0, 0.2, 1) for smooth easing

Key Principles:

Depth: Use multiple shadow layers for depth perception
Glassmorphism: Subtle backdrop-filter blur with semi-transparent backgrounds
Tactile: Cards should feel "touchable" with subtle 3D effects
Premium: Metallic borders, gradient fills, engraved text effects
Smooth: All animations use cubic-bezier easing, no abrupt transitions

Apply this design language consistently across all pages while maintaining the existing functionality and structure.ive 