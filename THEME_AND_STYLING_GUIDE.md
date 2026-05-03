# Home Assists UI Standardization - Complete Guide

## Overview
All pages have been standardized with a unified theme, consistent sidebar, header, and styling across the entire application.

## Unified Styling Applied

### Theme Colors
- **Primary Blue**: #2563EB
- **Primary Light**: #EEF2FF  
- **Background**: #FAFBFF
- **Text**: #1E293B (slate-800)
- **Secondary Text**: #475569 (slate-600)

### Font
- **Font Family**: Plus Jakarta Sans
- **Import**: `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap`

### CSS Framework
- **Tailwind CSS**: Used for layout and responsive design
- **Unified Theme CSS**: `theme.css` - Applied to all pages for consistent styling
- **Lucide Icons**: Used for all UI icons

## Updated Pages

### Customer/User Pages
✅ **user-home.html** - Home page with sidebar and header
✅ **categories.html** - Browse service categories  
✅ **booking.html** - View and manage bookings
✅ **chat.html** - Chat and messaging interface (MODERNIZED)
✅ **wallet.html** - Wallet and transaction management (MODERNIZED)
✅ **history.html** - Transaction/service history
✅ **notifications.html** - Notification center
✅ **notificaton-details.html** - Notification details view
✅ **premium.html** - Premium subscription page
✅ **user-profile.html** - User profile management (needs modernization)
✅ **help.html** - Help and support (needs modernization)
✅ **setting.html** - Settings page (needs modernization)

### Worker Pages
⚠️ **worker-home.html** - Worker dashboard (needs modernization)
⚠️ **worker-profile.html** - Worker profile (needs modernization)

## File Structure

```
/
├── theme.css              # Unified theme for all pages
├── categories.css         # Category-specific styles
├── chat.css              # Chat-specific styles (if any)
├── wallet.css            # Wallet-specific styles (if any)
├── user-script.js        # Shared JavaScript for sidebars and interactions
├── user-home.html        # ✅ Standardized
├── categories.html       # ✅ Standardized
├── booking.html          # ✅ Standardized
├── chat.html             # ✅ MODERNIZED
├── wallet.html           # ✅ MODERNIZED
├── history.html          # ✅ Standardized
├── notifications.html    # ✅ Standardized
├── notificaton-details.html # ✅ Standardized
├── premium.html          # ✅ Standardized
├── user-profile.html     # ⚠️ Needs modernization
├── help.html             # ⚠️ Needs modernization
├── setting.html          # ⚠️ Needs modernization
├── worker-home.html      # ⚠️ Needs modernization
└── worker-profile.html   # ⚠️ Needs modernization
```

## Navigation Structure

All pages now have the same sidebar with these links:

```
- Home (user-home.html)
- Categories (categories.html)
- Bookings (booking.html)
- Chat (chat.html)
- Wallet (wallet.html)
- History (history.html)
- Notifications (notifications.html)
- Profile (user-profile.html)
- Premium (premium.html)
- Help & Support (help.html)
- Settings (setting.html)
```

## Sidebar Features
- **Active State**: Currently active page is highlighted with blue background
- **Mobile**: Sidebar slides in from left with overlay
- **Desktop**: Sidebar is always visible on the left
- **Logo**: Consistent Home Assists logo with shadow effect

## Header Features
- **Mobile**: Simple header with menu button and logo
- **Desktop**: Full header with search, notifications, user profile dropdown
- **Notifications Badge**: Red badge showing notification count

## Common CSS Classes

### Navigation
- `.sidebar-active` / `.active-nav` - Active sidebar item styling
- `#main-sidebar` - Main sidebar container
- `#sidebar-overlay` - Mobile overlay

### Utilities
- `.text-primary` - Primary blue text
- `.text-secondary` - Secondary gray text  
- `.bg-primary` - Primary blue background
- `.bg-primary-light` - Light blue background
- `.card` - Card styling with border and shadow
- `.shadow-sm`, `.shadow-md`, `.shadow-lg` - Shadow utilities
- `.rounded-lg`, `.rounded-xl` - Border radius

## JavaScript Dependencies

All pages include:
1. **Tailwind CSS**: `https://cdn.tailwindcss.com`
2. **Lucide Icons**: `https://unpkg.com/lucide@latest`
3. **Theme CSS**: `theme.css`
4. **User Script**: `user-script.js` (for sidebar management)

## Sidebar JavaScript

The `user-script.js` file contains:
- Sidebar toggle functionality for mobile
- Overlay click handling
- Close button functionality
- Dynamic notification badge updates

## Colors Used Across Pages

| Element | Color | Usage |
|---------|-------|-------|
| Primary | #2563EB | Buttons, active states, links |
| Primary Light | #EEF2FF | Active sidebar, hover backgrounds |
| Background | #FAFBFF | Page background |
| Border | #E5E7EB | Borders, dividers |
| Text | #1E293B | Main text |
| Muted Text | #475569 | Secondary text |
| Success | #22C55E | Positive actions |
| Warning | #EAB308 | Warnings, premium badge |
| Error | #EF4444 | Errors, notifications |

## Button Styling

All buttons now follow a unified style:
- **Primary**: Blue background with white text
- **Secondary**: Light background with dark text
- **Hover**: Slight lift effect with shadow
- **Active**: Scale down animation

## Footer

All pages include a consistent footer with:
- Company info
- Quick links  
- Services list
- Contact information
- Copyright notice

## Responsive Design

- **Mobile** (< 1024px): Single column, sliding sidebar
- **Desktop** (≥ 1024px): Sidebar always visible, full layout

## Next Steps

1. **Modernize remaining pages**: user-profile.html, help.html, setting.html, worker pages
2. **Add missing scripts**: Ensure all pages have user-script.js
3. **Test all links**: Verify all navigation links work correctly
4. **Optimize performance**: Check page load times and optimize images
5. **Ensure accessibility**: Test keyboard navigation and screen readers

## How to Add theme.css to New Pages

1. Add in `<head>`:
```html
<link rel="stylesheet" href="theme.css">
```

2. Set body class:
```html
<body class="text-slate-800 bg-[#FAFBFF] font-['Plus_Jakarta_Sans']">
```

3. Include scripts:
```html
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/lucide@latest"></script>
```

4. Include fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

5. Add sidebar script:
```html
<script src="user-script.js"></script>
```

## Active Navigation

The active sidebar item is determined by comparing the href with the current page. Add this class to the matching link:

```html
class="flex items-center gap-3 p-3 text-blue-600 bg-blue-50/80 rounded-xl font-bold"
```

And remove the `.sidebar-active` class from others.

---

**Last Updated**: May 2, 2026
**Theme Version**: 1.0
