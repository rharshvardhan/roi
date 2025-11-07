# Information Modal - Visual Design Guide

## 🎨 Header Section

```
╔═══════════════════════════════════════════════════════════════╗
║  📊 Core Calculation Logic                             ✕     ║
║  How your ROI is calculated                                  ║
╚═══════════════════════════════════════════════════════════════╝
```

**Visual Elements:**
- **Gradient Background:** Blue (#2563eb) → Green (#10b981)
- **Text Color:** White
- **Emoji:** 📊 Adds visual interest
- **Close Button:** Large, easy to hit
- **Subtitle:** Smaller, lighter text explaining purpose

---

## 📋 Content Structure

### **Formula Section Layout**

```
┌─────────────────────────────────────────────────────────────┐
│ Step 1: Current State (Baseline)                     ┆      │
│                                                       ┆      │
│ Establishes baseline costs and metrics without AI... │      │
│                                                       ┆      │
│ ┌─────────────────────────────────────────────────┐  ┆      │
│ │ annual_fax_volume = monthly_fax_volume × 12    │  ┆      │
│ │ annual_labor_cost = number_of_staff × salary   │  ┆      │
│ │ annual_error_cost = volume × rate × cost       │  ┆      │
│ │ ...                                             │  ┆      │
│ └─────────────────────────────────────────────────┘  ┆      │
│                                                       ┆      │
│ ┌─────────────────────────────────────────────────┐  ┆      │
│ │ Example: 5,000 faxes/month                     │  ┆ Green│
│ │ annual_fax_volume = 5,000 × 12 = 60,000       │  ┆ Box  │
│ │ annual_labor_cost = 4 × $60,000 = $240,000    │  ┆      │
│ │ ...                                             │  ┆      │
│ └─────────────────────────────────────────────────┘  ┆      │
└─────────────────────────────────────────────────────────────┘
         Blue bars       Formula       Examples
       separate each    code boxes    (green style)
        subsection
```

**Color Coding:**
- **Blue Accent Bar** (left): Separates sections visually
- **Blue Formula Box:** Mathematical formulas
- **Green Formula Box:** Real worked examples
- **Gray Background:** For contrast

---

## 📊 Table Examples

### **Assumptions Table**

```
┌──────────────────────┬──────────┬──────────┬──────────┬────────────────────────┐
│ Metric               │ Year 1   │ Year 2   │ Year 3   │ Rationale              │
├──────────────────────┼──────────┼──────────┼──────────┼────────────────────────┤
│ adoption_rate        │ 50%      │ 80%      │ 95%      │ S-curve adoption       │
│ ai_accuracy          │ 95%      │ 97%      │ 98%      │ System improves        │
│ review_time          │ 2 min    │ 1.5 min  │ 1 min    │ Less review needed     │
│ compliance_reduction │ 70%      │ 85%      │ 95%      │ Better integration     │
└──────────────────────┴──────────┴──────────┴──────────┴────────────────────────┘

Key Metrics highlighted in blue pill badges:
┌──────────────┐
│ adoption_rate│  ← Monospace font, blue background
└──────────────┘
```

**Hover Effect:**
- Rows slightly highlight on hover (#f9fafb)
- Smooth transition (no jarring changes)

---

## 🎯 Icon & Button Styling

### **Info Icon (Header)**

```
Location: Top-right corner
┌─────────────────────────────────────────┐
│ Healthcare AI ROI Calculator      [ⓘ] │ ← Icon here
│ Calculate ROI for AI fax automation    │
└─────────────────────────────────────────┘

States:
- Default:  Gray (#6b7280), 24px
- Hover:    Blue (#2563eb), bg becomes light blue (#eff6ff)
- Click:    Opens modal with smooth animation
- Focus:    Ring-2 ring-blue-300 (accessibility)

Interaction:
```

### **Buttons**

```
┌─────────────────────────────────────────┐
│  ✕  (Top-right close)                   │
└─────────────────────────────────────────┘
States:
- Default:    White text, 20px
- Hover:      Scale up 10%, smooth transition
- Click:      Closes modal immediately

┌─────────────────────────────────────────┐
│  Got It!  (Bottom-right)                 │
└─────────────────────────────────────────┘
States:
- Default:    Gradient bg, white text
- Hover:      Translates up -2px, adds shadow
- Click:      Closes modal
- Focus:      Visible focus ring
```

---

## 📐 Layout Dimensions

```
Screen: 1920px (desktop)
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│   ┌────────────────────────────────────────────────────────┐   │
│   │  Modal (max-width: 900px, centered)                    │   │
│   │                                                        │   │
│   │  Header (padding: 24px)                               │   │
│   │  ┌──────────────────────────────────────────────────┐ │   │
│   │  │ 📊 Core Calculation Logic          ✕           │ │   │
│   │  │ How your ROI is calculated                      │ │   │
│   │  └──────────────────────────────────────────────────┘ │   │
│   │                                                        │   │
│   │  Body (padding: 32px, max-height: 90vh, overflow-y)  │   │
│   │  ┌──────────────────────────────────────────────────┐ │   │
│   │  │                                                  │ │   │
│   │  │  [Multiple formula sections with scrolling]     │ │   │
│   │  │                                                  │ │   │
│   │  └──────────────────────────────────────────────────┘ │   │
│   │                                                        │   │
│   │  Footer (padding: 16px 24px)                          │   │
│   │  ┌──────────────────────────────────────────────────┐ │   │
│   │  │                            [Got It!]            │ │   │
│   │  └──────────────────────────────────────────────────┘ │   │
│   │                                                        │   │
│   └────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### **Mobile Layout** (320px width)

```
┌──────────────────────┐
│ 📊 Core Calc Logic ✕ │  (Compressed header)
│ How your ROI calcs   │
├──────────────────────┤
│                      │  (Body, 95% width)
│  [Content scrolls]   │
│                      │
├──────────────────────┤
│        [Got It!]     │  (Full-width button area)
└──────────────────────┘
```

---

## 🎨 Color Palette

```
Primary Colors:
┌─────────────────────────────────────────────────────────────┐
│ Blue (#2563eb)          ████████ 37, 99, 235                │
│ Green (#10b981)         ████████ 16, 185, 129               │
│ Gray (#f9fafb)          ████████ 249, 250, 251              │
│ Dark Gray (#1f2937)     ████████ 31, 41, 55                 │
│ Medium Gray (#6b7280)   ████████ 107, 114, 128              │
│ Light Gray (#e5e7eb)    ████████ 229, 231, 235              │
└─────────────────────────────────────────────────────────────┘

Component Colors:
- Header Background:     Blue→Green gradient
- Header Text:           White
- Formula Box Border:    Blue (#2563eb) or Green (#10b981)
- Formula Box Background: Light gray (#f9fafb) or light green
- Text:                  Dark gray (#1f2937)
- Secondary Text:        Medium gray (#6b7280)
- Accent (badges):       Blue background with darker blue text
- Hover:                 Light blue (#eff6ff)
```

---

## 🎬 Animation Timeline

### **Opening Modal**

```
Click info icon
    ↓ (0ms)
Overlay opacity: 0 → 1 (300ms)
Modal translateY: 20px → 0 (300ms)
Modal opacity: 0 → 1 (300ms)
    ↓ (300ms)
Modal fully visible, body scroll disabled
```

### **Closing Modal**

```
Click X or Done or Escape
    ↓ (0ms)
Modal opacity: 1 → 0 (300ms)
Modal translateY: 0 → 20px (300ms)
Overlay opacity: 1 → 0 (300ms)
    ↓ (300ms)
Modal hidden, body scroll re-enabled
```

### **Micro-Interactions**

```
Info Icon Hover:
- Scale: 1 → 1 (no scale change)
- Color: #6b7280 → #2563eb (200ms)
- Background: transparent → #eff6ff (200ms)

Button Hover:
- Transform: translateY(0) → translateY(-2px) (200ms)
- Box-shadow: 0 → shadow-lg (200ms)

Table Row Hover:
- Background: white → #f9fafb (100ms)
```

---

## 📝 Typography Hierarchy

```
Modal Title (Header)
┌─────────────────────────────┐
│ 📊 Core Calculation Logic   │ ← 22px bold, white
│ How your ROI is calculated  │ ← 14px regular, light blue
└─────────────────────────────┘

Section Title (Body)
┌─────────────────────────────┐
│ ▄ Step 1: Current State     │ ← 18px bold, dark gray
│   (Blue accent bar)         │
└─────────────────────────────┘

Section Text
Establishes baseline costs and... ← 14px regular, dark gray

Formula Code
annual_fax_volume = monthly × 12  ← 13px monospace, dark gray

Key Metric Badge
┌─────────────────┐
│adoption_rate    │ ← 12px monospace, blue bg, dark blue text
└─────────────────┘

Description Text
Organizational adoption follows S-curve ← 13px italic, medium gray
```

---

## 🔄 State Diagram

```
                    [Initial State]
                          ↓
                    [View Modal]
                  (click info icon)
                          ↓
              ┌─────────────────────┐
              │  Modal Visible      │
              │  Body scroll: OFF   │
              └─────────────────────┘
              /          |          \
             /           |           \
        [Close X]   [Escape]    [Outside Click]
           |             |             |
            \            |            /
             \           |           /
              └──────────┴──────────┘
                         ↓
              ┌─────────────────────┐
              │  Modal Hidden       │
              │  Body scroll: ON    │
              └─────────────────────┘
                         ↓
                    [Done]
```

---

## 📱 Responsive Behavior

```
XS (320px)  SM (640px)  MD (768px)  LG (1024px)  XL (1280px)
┌─────────┬─────────┬─────────┬──────────┬──────────┐
│ 95%     │ 95%     │ 90%     │ 900px    │ 900px    │
│ Modal   │ Modal   │ Modal   │ Modal    │ Modal    │
│ Full    │ Full    │ Full    │ Centered │ Centered │
│ Screen  │ Screen  │ Screen  │ w/ gaps  │ w/ gaps  │
│ + pad   │ + pad   │ + pad   │          │          │
└─────────┴─────────┴─────────┴──────────┴──────────┘

Button sizes stay 44px+ on all screens for touch
Text never smaller than 14px for readability
Tables scroll horizontally if needed on mobile
```

---

## ✨ Professional Design Elements

✅ **Gradient Header**
- Creates visual hierarchy
- Shows importance/premium feel
- Matches app brand

✅ **Color-Coded Boxes**
- Blue for formulas (technical)
- Green for examples (practical)
- Aids information scanning

✅ **Monospace Font**
- Makes equations more readable
- Professional, technical appearance
- Easy to copy/understand

✅ **Ample Whitespace**
- 32px padding in body
- 24px section spacing
- Prevents visual clutter

✅ **Smooth Animations**
- 300ms modal animations
- 200ms micro-interactions
- No jarring transitions

✅ **Clear Visual Hierarchy**
- Large section titles
- Color accents for emphasis
- Proper font sizing progression

✅ **Professional Tables**
- Clean borders
- Alternating context (metadata)
- Hover states for interactivity

✅ **Accessibility First**
- High contrast ratios
- Focus indicators
- Keyboard navigation
- Semantic HTML

---

## 🎯 Design Principles Applied

1. **Visual Hierarchy** - Header > Title > Content > Footer
2. **Color Consistency** - Brand colors used throughout
3. **Spacing** - Consistent padding/margins
4. **Readability** - Large text, high contrast
5. **Accessibility** - WCAG AA compliant
6. **Responsiveness** - Works on all devices
7. **Performance** - Smooth 60fps animations
8. **Usability** - Clear close options, intuitive layout

---

This professional design creates a trustworthy, transparent interface that helps users understand the calculation methodology while maintaining visual appeal and usability.
