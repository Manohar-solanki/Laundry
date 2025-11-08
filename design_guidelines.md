# Design Guidelines: Premium Bilingual Laundry Service Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from **Airbnb** (trust-building, local service feel) and **Stripe** (professional, clean aesthetics) with culturally-resonant Rajasthani touches.

## Core Design Principles
- **Inclusivity**: Seamless bilingual experience (English + Hindi) without visual chaos
- **Professionalism**: Premium aesthetic that builds trust and credibility
- **Local Resonance**: Subtle Rajasthani design elements without appearing themed

---

## Typography System

**Font Family**: Noto Sans (Google Fonts) - excellent Devanagari and Latin support

**Hierarchy**:
- Hero Headlines: text-5xl md:text-6xl, font-bold (English), font-semibold (Hindi - Devanagari renders heavier)
- Section Headings: text-3xl md:text-4xl, font-semibold
- Subheadings: text-xl md:text-2xl, font-medium
- Body Text: text-base md:text-lg, font-normal
- Small Text/Captions: text-sm, font-normal

**Language-Specific Adjustments**:
- Hindi text containers: Add 20% extra width flexibility
- Line-height: Use leading-relaxed (1.625) for Hindi readability

---

## Layout & Spacing System

**Tailwind Units**: Consistent use of 4, 6, 8, 12, 16, 20, 24, 32 spacing units
- Component padding: p-6 md:p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Container max-width: max-w-7xl
- Content max-width: max-w-4xl (for readability)

**Grid Strategy**:
- Services: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Pricing table: grid-cols-1 md:grid-cols-2
- How It Works: grid-cols-1 md:grid-cols-4 (visual steps)

---

## Color Palette (Rajasthani-Inspired)

**Primary Colors**:
- Terracotta: #D4725B (primary CTA, accents)
- Deep Indigo: #3B4A72 (headers, important text)
- Sandstone: #F5E6D3 (backgrounds, subtle sections)

**Neutrals**:
- Charcoal: #2C2C2C (body text)
- Warm Gray: #F9F7F4 (section backgrounds)
- White: #FFFFFF (main background)

**Semantic**:
- Success: #2D7A3E (form confirmations)
- Info: #3B82F6 (informational badges)

---

## Component Library

### Language Switcher
- Position: Fixed top-right (top-4 right-4)
- Design: Pill-shaped toggle with smooth transition
- Labels: "हिंदी / English" with clear active state
- Interaction: Instant content swap (no page reload)

### Hero Section
- Height: min-h-screen with subtle gradient overlay
- **Large Hero Image**: Premium laundry service imagery (folded white linens, professional setting)
- Content: Centered with language-switched headline + CTA button with blur backdrop
- Trust badge: "100% संतुष्टि की गारंटी / 100% Satisfaction Guaranteed" below CTA

### Service Cards
- Cards with subtle shadow: shadow-md hover:shadow-lg
- Icon at top (🧺 👔 👗 🧵) - 48×48px, terracotta color
- Title: bilingual, font-semibold
- Description: 2-3 lines, both languages
- Padding: p-6, rounded-xl, bg-white

### Pricing Table
- Bordered cards: border-2, rounded-lg
- Service name: English / Hindi stacked
- Price: ₹ symbol prominent, text-2xl font-bold
- Description: Small text below
- Alternating subtle backgrounds for visual rhythm

### Booking Form
- Single-column form, max-w-2xl
- Field labels: Bilingual (Name / नाम)
- Input styling: border-2 rounded-lg p-4 focus:border-terracotta
- Fields: Name, Phone, Address, Pickup Date/Time, Service Type (dropdown), Special Instructions
- Submit button: Full-width, bg-terracotta with white text, rounded-lg py-4
- Success message: Bilingual confirmation with WhatsApp quick action

### How It Works (Visual Steps)
- 4-step horizontal flow (mobile: vertical)
- Numbered circles with icons (📱 🚗 🧼 📦)
- Step title + description in both languages
- Connecting lines between steps

### FAQ Accordion
- Question in both languages (click to expand)
- Smooth expand/collapse animation
- Icon: + (collapsed) / − (expanded)
- Answers in natural conversational tone

### Footer
- 3-column grid (Services, Contact, Hours)
- Social links (WhatsApp prominent)
- Subtle jaali pattern background (5% opacity)
- Sandstone background color

---

## Cultural Design Elements

**Subtle Rajasthani Touches**:
- Jaali-inspired pattern: SVG background in footer/dividers (5% opacity, indigo)
- Sandstone texture: Soft background in alternate sections
- Terracotta accents: Buttons, links, important highlights
- NOT to be used: Overly decorative borders, heavy patterns, tourism imagery

**Icons Strategy**:
- Use Heroicons for UI elements (chevrons, menu, close)
- Custom illustrative icons for services (laundry-specific)
- Emojis sparingly for visual communication (🕒 ⭐ ✓)

---

## Responsive Behavior

**Mobile-First**: Design for smartphone users primarily
- Navigation: Hamburger menu with language switcher always visible
- Forms: Single column, large touch targets (min 48px height)
- Pricing: Stack cards vertically
- Hero: Reduce text size, maintain image impact

**Breakpoints**:
- Mobile: base (< 768px)
- Tablet: md (768px - 1024px)
- Desktop: lg (1024px+)

---

## Accessibility

- Language attribute: `lang="en"` or `lang="hi"` toggles on root element
- Form labels: Properly associated with inputs
- Color contrast: WCAG AA compliant (4.5:1 minimum)
- Focus states: Clear 2px outline on all interactive elements
- Screen reader support: Announce language changes

---

## Images

**Hero Section**: Large full-width hero image (1920×1080) showing pristine folded white linens, professional laundry setting, warm lighting - evokes premium quality and care

**Service Section Icons**: Clean, minimalist icons representing each service category (no photographic images needed here)

**Trust Section**: Optional small team photo or service vehicle image to build local credibility

---

## Animations

**Minimal & Purposeful**:
- Language toggle: Smooth fade (300ms)
- Form submission: Success checkmark animation
- Card hover: Subtle lift (translateY -4px)
- NO scroll animations or parallax effects