# 🎬 Animation Reference Guide

## Screen-by-Screen Animation Breakdown

### 🏠 Landing Screen
**Animations:**
- Main card: `float` (6s infinite) - gentle up/down movement
- Heart emoji (💘): `heartbeat` (1.5s infinite) - pulsing scale
- Decorative hearts: `float` (3s infinite) - slower floating
- Button hover: `bounce` (0.6s) - playful jump on hover

**Triggers:**
- Hover on button → Heart emoji appears inside button text
- Hover on button → Scale up + shadow increase

---

### 🔐 Authorization Screen
**Animations:**
- Icon transition: Lock (🔒) → Heart (💖) after 500ms
- Heart state: `heartbeat` (1.5s infinite)
- Lock state: `pulse` (1s once)
- Loading heart: `heartbeat` (1s infinite)

**Sequence:**
1. Screen loads with lock icon
2. After 0.5s, lock transforms to heart
3. Heart begins pulsing
4. On auth click → Loading state with beating heart

---

### 💌 Username Input Screen
**Animations:**
- Main emoji: `float` (4s infinite)
- Floating hearts: `floatSlow` (2s) - spawned on each keystroke
- Input focus: `glow` (2s infinite) - pulsing shadow

**Interactive:**
- Each character typed → New heart spawns at random position
- Hearts fade out after 2 seconds
- Input glow activates on focus

---

### ✨ Match Generation Screen (Most Complex!)
**Animations:**
1. **Background hearts**: `spin` (3s infinite) - large rotating hearts
2. **Cupid arrow**: `flyAcross` (2s infinite) - horizontal flight
3. **Blooming flowers**: `bloom` (1s staggered) - 8 flowers, 0.1s delay each
4. **Swirling hearts**: `swirl` (2s staggered) - 12 hearts, 0.15s delay each
5. **Central heart**: `heartbeat` (0.8s infinite) - fast pulse
6. **Text messages**: `pulse` (1.5s infinite) - cycling every 1s

**Timeline:**
- 0s: Spinning hearts start
- 0.5s: Cupid arrow appears
- 1.5s: Flowers begin blooming
- Continuous: Hearts swirl, messages cycle

**Messages Cycle:**
1. "Checking compatibility…"
2. "Aligning heartbeats…"
3. "Consulting Cupid…"
4. "Almost there…"

---

### 💞 Match Result Screen
**Animations:**
- Card entrance: Scale 0.8 → 1 (0.5s ease-out)
- Card idle: `float` (8s infinite) + `glow` (3s infinite)
- Compatibility badge: `pulse` (2s infinite)
- Reason items: `slideUp` (0.5s staggered by 0.1s)
- Decorative hearts: `float` (3s infinite)
- Background petals: `floatSlow` (10-15s infinite)

**Sequence:**
1. Screen loads, card invisible
2. After 300ms: Card fades in and scales up
3. After 800ms: Reasons slide up one by one
4. Continuous: Card floats, badge pulses, petals fall

**Hover Effects:**
- Reason items: Translate right 8px on hover

---

### 📤 Share Screen
**Animations:**
- Envelope emoji: `bounce` (1s infinite)
- Confetti hearts: `confetti` (2-4s) - 30 hearts on share click

**Confetti Trigger:**
1. User clicks "Share on X"
2. 30 hearts spawn at random X positions
3. Each falls with rotation (720deg)
4. Random delays (0-0.5s)
5. Random durations (2-4s)
6. After 1.5s → Transition to delight screen

---

### 🎉 Final Delight Screen (Grand Finale!)
**Animations:**
1. **Firework hearts**: Custom radial explosion
   - 20 hearts
   - Each travels outward in different direction
   - Distance: 150-250px
   - Duration: 1.5s
   - Staggered delays: 0-0.5s

2. **Blooming flowers**: `bloom` (1.2s staggered)
   - 12 flowers at bottom
   - 0.08s delay between each
   - Starts after 500ms

3. **Sparkle particles**: `sparkle` (1.5s infinite)
   - 15 particles
   - Random positions
   - Continuous twinkling

4. **Main heart**: `heartbeat` (1.5s infinite)

**Timeline:**
- 0s: Fireworks begin exploding
- 0.5s: Flowers start blooming
- Continuous: Sparkles twinkle, heart beats

---

## 🎨 Global Background Animations

### Floating Background Component
**Always Active:**
- 20 particles (mix of hearts 💖 and petals 🌸)
- Each has random:
  - Horizontal position (0-100%)
  - Delay (0-10s)
  - Duration (15-25s)
- Animation: `floatSlow` - bottom to top with rotation

**Sparkles:**
- 15 sparkle particles
- Random positions
- `sparkle` animation (1.5s infinite)
- Creates ambient magical effect

---

## 🎯 Animation Performance Tips

### GPU-Accelerated Properties Used:
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (for blur effects)

### Avoided Properties:
- `width`, `height` (causes reflow)
- `top`, `left` (use `transform` instead)
- `margin`, `padding` (for animations)

### Optimization Techniques:
1. **will-change**: Implicitly added by browser for animated elements
2. **transform**: All movement uses translate instead of position
3. **Staggered delays**: Prevents all animations starting simultaneously
4. **Infinite loops**: Use `infinite` keyword for continuous animations
5. **Ease functions**: `ease-in-out` for natural motion

---

## 🔧 Customizing Animations

### Speed Up/Slow Down
Change duration in CSS:
```css
/* Faster */
animation: heartbeat 0.5s ease-in-out infinite;

/* Slower */
animation: heartbeat 3s ease-in-out infinite;
```

### Change Easing
```css
/* Bouncy */
animation: float 3s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;

/* Linear (constant speed) */
animation: float 3s linear infinite;

/* Ease-in (slow start) */
animation: float 3s ease-in infinite;
```

### Add Delay
```css
/* Wait 2 seconds before starting */
animation: heartbeat 1.5s ease-in-out 2s infinite;
```

### Play Once
```css
/* Remove 'infinite' */
animation: slideUp 0.5s ease-out forwards;
/* 'forwards' keeps final state */
```

---

## 💡 Animation Combinations

### Floating + Glowing Card
```css
animation: float 6s ease-in-out infinite, 
           glow 3s ease-in-out infinite;
```

### Entrance + Idle
```css
/* Entrance */
animation: slideUp 0.5s ease-out forwards;

/* Then add idle animation via JavaScript after entrance completes */
setTimeout(() => {
  element.style.animation = 'float 4s ease-in-out infinite';
}, 500);
```

---

## 🎭 Emotion-Driven Animation Choices

| Emotion | Animation Type | Example |
|---------|---------------|---------|
| **Curiosity** | Gentle floating | Landing screen hearts |
| **Excitement** | Fast heartbeat | Generation screen |
| **Joy** | Bouncing | Share button |
| **Romance** | Slow pulse | Compatibility badge |
| **Celebration** | Explosion | Firework hearts |
| **Magic** | Swirling | Generation particles |
| **Delight** | Sparkles | Background twinkles |

---

## 📊 Animation Timing Chart

```
Landing Screen:     [========] 6s float cycle
Auth Screen:        [==] 1.5s heartbeat
Input Screen:       [====] 4s float, 2s typing hearts
Generation Screen:  [====] 4s total (fixed duration)
  ├─ Spin:          [========] 3s infinite
  ├─ Arrow:         [====] 2s infinite
  ├─ Bloom:         [==] 1s staggered
  └─ Swirl:         [====] 2s staggered
Result Screen:      [========] 8s float, 3s glow
Share Screen:       [==] 1s bounce, 2-4s confetti
Delight Screen:     [===] 1.5s fireworks, 1.2s bloom
```

---

## 🌟 Best Practices

1. **Subtle is Better**: Animations should enhance, not distract
2. **Consistent Timing**: Related elements use similar durations
3. **Stagger Delays**: Prevents overwhelming simultaneous motion
4. **Purposeful Motion**: Every animation has a reason
5. **Performance First**: Use transform and opacity when possible
6. **Mobile Friendly**: Test on slower devices
7. **Accessibility**: Respect `prefers-reduced-motion` (future enhancement)

---

## 🚀 Advanced Techniques Used

### Dynamic Keyframes (Fireworks)
```typescript
// Generate unique keyframe for each particle
<style jsx>{`
  @keyframes firework-${i} {
    100% {
      transform: translate(${x}px, ${y}px);
    }
  }
`}</style>
```

### Conditional Animations
```typescript
// Different animation based on state
animation: iconState === 'heart' 
  ? 'heartbeat 1.5s ease-in-out infinite' 
  : 'pulse 1s ease-in-out'
```

### Programmatic Spawning
```typescript
// Create hearts on user input
useEffect(() => {
  if (username.length > 0) {
    const newHeart = { id: Date.now(), x: random(), y: random() };
    setFloatingHearts(prev => [...prev, newHeart]);
  }
}, [username]);
```

---

**Happy Animating! ✨💖**
