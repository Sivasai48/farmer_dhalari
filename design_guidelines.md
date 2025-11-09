# Farmer-Dhalari Network Design Guidelines

## Design Approach
**System-Based Approach** - Drawing inspiration from modern dashboard designs (Linear, Vercel, Notion) combined with Material Design principles for form-heavy, data-dense applications. The design prioritizes clarity, efficiency, and accessibility for users who may have varying levels of technical literacy.

## Typography System
- **Primary Font**: Inter or DM Sans from Google Fonts
- **Headings**: Font weights 600-700, sizes from text-2xl (dashboard headers) to text-4xl (page titles)
- **Body Text**: Font weight 400-500, text-base (16px) for optimal readability
- **Labels & Metadata**: text-sm with font-medium (500) for form labels, table headers
- **Micro Text**: text-xs for timestamps, helper text, badges

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: gap-6 or gap-8 for vertical rhythm
- Card spacing: m-4 or m-6 between cards
- Form field spacing: space-y-4 for consistent vertical flow

**Dashboard Structure**:
- **Sidebar**: Fixed width 16rem (w-64), height full-screen (h-screen), with 4-6 navigation items, logo at top, logout at bottom
- **Main Content Area**: Full remaining width with max-w-7xl container, padding px-6 md:px-8 lg:px-12, py-6
- **Top Bar**: h-16, sticky with user info, notifications, role indicator on right
- **Responsive Breakpoint**: Sidebar collapses to hamburger menu below md (768px)

## Core Component Library

### Navigation & Structure
- **Sidebar Navigation Items**: Flex row with icon (w-5 h-5) + label, padding px-4 py-3, rounded-lg, hover states, active indicator
- **Role Selection Landing**: Two large cards (min-h-64) in centered grid (md:grid-cols-2), each with icon, heading, description, and primary button
- **Breadcrumbs**: Use chevron separators, text-sm, top of content area below topbar

### Forms & Inputs
- **Form Container**: Max-width prose or max-w-2xl for comfortable reading/input
- **Input Fields**: h-11 with rounded-lg borders, px-4 padding, focus rings
- **Textarea**: min-h-32 for descriptions, resizable
- **Select Dropdowns**: Chevron-down icon, same height as inputs
- **Multi-Select Tags**: Pill-style badges with remove icons inside select interface
- **File Upload**: Dashed border zone, centered upload icon and text, with preview thumbnails below (grid-cols-3 gap-4)
- **Form Buttons**: Primary action h-11, secondary/cancel h-10, gap-3 between buttons
- **Validation**: Inline error text-sm below fields, success checkmark icons

### Data Display
- **Tables**: Full-width with sticky header, alternating row backgrounds, hover states, rounded corners
- **Table Headers**: font-medium text-sm, padding py-3 px-4
- **Table Cells**: text-sm, py-4 px-4, align-left for text, align-right for numbers
- **Search & Filter Bar**: Sticky above table, flex row with search input (flex-1) + filter dropdowns + action buttons
- **Empty State**: Centered icon (w-16 h-16), heading, and descriptive text in table area
- **Pagination**: Bottom of table, centered, with page numbers and prev/next buttons

### Cards & Panels
- **Dashboard Cards**: Rounded-xl borders, padding p-6, min-height for consistency
- **Stat Cards**: Grid layout (grid-cols-1 md:grid-cols-3), icon top-left, large number, label below
- **Dhalari/Farmer Info Cards**: Vertical layout with avatar/icon top, details in key-value pairs, action button bottom
- **Prediction Result Panels**: Bordered sections with heading, data grid (grid-cols-2), and recommendation list

### Interactive Elements
- **Primary Buttons**: h-11, rounded-lg, font-medium, px-6, with loading spinner states
- **Secondary Buttons**: Same height, outlined variant
- **Icon Buttons**: Square (w-10 h-10), rounded-lg, icon centered
- **Badges**: px-3 py-1, text-xs, rounded-full for status indicators (Accepting/Not Accepting, Active/Inactive)
- **Tabs**: Underline variant, text-sm font-medium, indicator bar below active

### AI Chatbot Interface
- **Chat Container**: Max-w-4xl centered, h-[calc(100vh-8rem)] with header, scrollable message area, fixed input bottom
- **Message Bubbles**: max-w-md, rounded-2xl, padding p-4, farmer messages align-right, bot align-left
- **Avatar Icons**: w-8 h-8 rounded-full next to each message
- **Typing Indicator**: Three animated dots in bot bubble
- **Input Box**: h-14, rounded-full, px-6, with send icon button right (rounded-full, w-10 h-10)
- **Timestamps**: text-xs above message groups, centered

### Notifications & Feedback
- **Toast Notifications**: Top-right corner, slide-in animation, icon + message + close button, auto-dismiss after 4s
- **OTP Display Banner**: Full-width below topbar, prominent text-lg OTP code, copy button, dismissible
- **Loading Skeletons**: Match component dimensions with animated pulse, rounded corners matching actual components
- **Progress Indicators**: Circular spinner for button states, linear for page transitions

## Accessibility Implementation
- **Focus Indicators**: 2px ring offset on all interactive elements
- **ARIA Labels**: All icons and icon-only buttons
- **Form Labels**: Always visible, associated with inputs via htmlFor
- **Keyboard Navigation**: Tab order follows visual hierarchy, Enter submits forms, Escape closes modals
- **Screen Reader Text**: Hidden labels for context where visual-only indicators exist

## Animations (Minimal)
- **Page Transitions**: Framer Motion fade + slide-up (y: 10 to 0), duration 200ms
- **Hover States**: Scale 1.02 on cards, opacity changes on buttons - all 150ms ease-in-out
- **Loading States**: Pulse animation on skeletons, rotate on spinners
- **Toast Entry/Exit**: Slide from right, fade out - 300ms
- **NO**: Parallax, scroll-triggered animations, excessive micro-interactions

## Images
**Profile/Role Icons**: Large illustrative icons (w-32 h-32) on role selection cards - farming/handshake themed
**Empty State Illustrations**: Simple line-art style icons (w-24 h-24) for empty tables/lists
**Crop/Product Thumbnails**: Square aspect ratio (aspect-square) in upload previews and info cards
**No Hero Image**: This is a dashboard application - landing goes directly to role selection with icon-based cards