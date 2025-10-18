# SmartStock Design Guidelines

## Design Approach: Enterprise Design System
**Selected System:** Carbon Design (IBM) principles adapted with modern Tailwind implementation
**Justification:** Data-heavy inventory management requires professional, enterprise-grade patterns with excellent information density and clarity. Drawing additional inspiration from Linear (clean data tables), Notion (intuitive navigation), and modern dashboard systems.

**Core Design Principles:**
- Information density without clutter
- Professional credibility and trust
- Operational efficiency over decoration
- Clear visual hierarchy for critical data
- Scannable layouts for quick decision-making

## Color Palette

**Dark Mode (Primary):**
- Background: 222 14% 8% (deep charcoal)
- Surface: 222 14% 12% (elevated panels)
- Surface Elevated: 222 14% 16% (cards, modals)
- Border: 222 12% 22% (subtle dividers)
- Primary: 210 100% 56% (professional blue)
- Primary Hover: 210 100% 48%
- Success: 142 76% 45% (stock available)
- Warning: 38 92% 50% (low stock alert)
- Danger: 0 84% 60% (critical alerts)
- Text Primary: 210 20% 98%
- Text Secondary: 215 16% 65%
- Text Muted: 215 10% 45%

**Light Mode:**
- Background: 0 0% 100%
- Surface: 210 20% 98%
- Surface Elevated: 0 0% 100%
- Border: 214 15% 88%
- Primary: 210 100% 48%
- Text Primary: 222 47% 11%
- Text Secondary: 215 14% 34%

**Accent Colors:**
- AI Features: 271 76% 62% (purple for AI assistant)
- Analytics: 199 89% 48% (cyan for charts)

## Typography

**Font Families:**
- Primary: Inter (system-ui fallback) - all UI text
- Monospace: 'JetBrains Mono' - SKU, codes, data tables

**Scale:**
- Hero/Dashboard Title: text-3xl font-bold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles: text-lg font-medium (18px)
- Body/Table: text-sm font-normal (14px)
- Labels/Meta: text-xs font-medium (12px)
- Micro Data: text-xs (11px)

**Hierarchy:**
- Primary headings: font-bold with tight tracking
- Data labels: font-medium uppercase text-xs with wider tracking
- Table data: font-normal with tabular-nums

## Layout System

**Spacing Primitives:** Use Tailwind units of 1, 2, 3, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Component padding: p-4, p-6 (cards, panels)
- Section spacing: gap-6, gap-8 (between major sections)
- Micro spacing: gap-2, gap-3 (form fields, button groups)
- Page margins: px-6 md:px-8 lg:px-12

**Grid System:**
- Dashboard: 12-column grid with gap-6
- Main content area: max-w-7xl mx-auto
- Sidebar: fixed w-64 (desktop), drawer (mobile)
- Data tables: w-full with horizontal scroll on mobile

## Component Library

**Navigation:**
- Top bar: h-16 fixed with logo, search, notifications, profile
- Sidebar: w-64 fixed left, collapsible, grouped menu items with icons
- Active state: bg-primary/10 with border-l-3 border-primary
- Icons: Heroicons (outline for inactive, solid for active)

**Cards/Panels:**
- Border: border border-border rounded-lg
- Padding: p-6
- Shadow: shadow-sm (subtle elevation)
- Hover: hover:border-primary/30 transition-colors

**Data Tables:**
- Header: bg-surface sticky top-0 text-xs font-medium uppercase text-muted
- Row: border-b border-border hover:bg-surface/50
- Cell padding: px-4 py-3
- Alternating rows: even:bg-surface/30 (optional for dense tables)
- Actions column: fixed right with icon buttons

**Forms:**
- Input fields: h-10 px-3 bg-surface border border-border rounded-md
- Focus: ring-2 ring-primary/20 border-primary
- Labels: text-sm font-medium mb-1.5
- Error state: border-danger text-danger
- Select dropdowns: Custom styled with chevron icon

**Buttons:**
- Primary: bg-primary text-white px-4 h-10 rounded-md font-medium
- Secondary: border border-border bg-transparent hover:bg-surface
- Ghost: hover:bg-surface/50
- Icon buttons: w-9 h-9 rounded-md flex items-center justify-center
- AI Actions: bg-gradient-to-r from-purple-600 to-blue-600

**Charts/Analytics:**
- Use Recharts with consistent color scheme
- Background: bg-surface p-6 rounded-lg
- Grid lines: stroke in border color, very subtle
- Tooltips: bg-surface-elevated border shadow-lg
- Chart colors: Primary (blue), Success (green), Warning (amber), Accent (cyan)

**Modals/Dialogs:**
- Overlay: bg-black/50 backdrop-blur-sm
- Content: bg-surface-elevated max-w-2xl rounded-lg shadow-xl
- Padding: p-6
- Close button: absolute top-4 right-4

**AI Chatbot Interface:**
- Fixed bottom-right: w-96 h-[600px] on desktop
- Messages: alternate left (AI) right (user) layout
- AI messages: bg-purple-600/10 with purple accent border
- Input: sticky bottom with send button
- Typing indicator: animated dots

**Notifications/Alerts:**
- Toast: fixed top-4 right-4 with slide-in animation
- Low stock badge: bg-warning/10 text-warning border-warning/20
- Critical alert: bg-danger/10 text-danger with pulse animation
- Success confirmation: bg-success/10 text-success

**Status Indicators:**
- In Stock: green dot + text
- Low Stock: amber dot + text
- Out of Stock: red dot + text
- On Order: blue dot + text

## Animations
Use sparingly for functional feedback only:
- Transitions: transition-colors duration-200
- Loading states: animate-pulse on skeleton screens
- Chart animations: smooth entry with 300ms delay
- Notifications: slide-in from right
- Modal: scale from 95% to 100% with fade

## Images
No hero images - this is a utility dashboard. Use:
- Empty state illustrations (simple line art for "No inventory items yet")
- Product thumbnails in inventory lists (64x64 or 80x80)
- Supplier logos in supplier management section
- Chart visualizations for all analytics

## Responsive Behavior
- Desktop (lg+): Sidebar always visible, multi-column layouts, expanded tables
- Tablet (md): Collapsible sidebar, 2-column grids become single
- Mobile: Bottom navigation, stacked layouts, horizontal scroll for tables, drawer menu

## Key Screens Layout
1. **Dashboard:** 3-column metric cards, 2-column chart grid, recent activity list
2. **Inventory List:** Full-width data table with filters, search, bulk actions toolbar
3. **Product Detail:** 2-column (image/specs left, stock/supplier right)
4. **Analytics:** Stacked full-width charts with date range selector
5. **AI Assistant:** Persistent chat widget, expandable to full screen