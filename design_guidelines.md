# Design Guidelines: Crime Trend Analysis Dashboard

## Design Approach

**Selected Approach:** Design System-Based (Data-Focused Analytics)

**Justification:** This is a utility-focused, information-dense application where data clarity, efficiency, and usability are paramount. The application centers on analytics, charts, maps, and tabular data—not visual storytelling.

**Primary References:** 
- Linear (clean, functional interface with excellent data hierarchy)
- Tableau/Analytics platforms (data visualization best practices)
- Google Maps Dashboard patterns (for map integration)

**Key Design Principles:**
- Data clarity over decoration
- Efficient information scanning
- Consistent, predictable interactions
- Professional, trustworthy aesthetic appropriate for crime data

---

## Typography

**Font Stack:** Inter (Google Fonts) - exceptional readability for data-heavy interfaces

**Hierarchy:**
- **Page Titles:** text-3xl font-bold (Dashboard, Analytics, Add Crime)
- **Section Headers:** text-xl font-semibold (Cards titles, Chart labels)
- **Data Labels:** text-sm font-medium (Table headers, Form labels)
- **Body/Data:** text-base font-normal (Crime descriptions, table cells)
- **Metadata:** text-sm text-gray-600 (Timestamps, secondary info)

---

## Layout System

**Spacing Units:** Use Tailwind spacing: **4, 6, 8, 12, 16** (as in p-4, gap-6, mb-8, py-12, mt-16)

**Container Structure:**
- Max width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Page padding: `py-8` for consistent vertical rhythm
- Card spacing: `gap-6` between dashboard cards
- Section spacing: `space-y-8` for stacked content

**Grid Patterns:**
- Dashboard cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`
- Charts section: `grid grid-cols-1 lg:grid-cols-2 gap-8`
- Form fields: Single column with `space-y-6`

---

## Component Library

### Navigation
- Horizontal navbar with logo + navigation links
- Links: Dashboard | Add Crime | Analytics
- Clean, minimal design with subtle hover states

### Dashboard Cards (Statistics)
- Clean cards with rounded corners (`rounded-lg`)
- Padding: `p-6`
- Display: Total Crimes, Crimes by Top Type, Average Severity, Recent Incidents
- Structure: Large number (text-3xl font-bold) + small label (text-sm)
- Icon in top-right corner (from Heroicons)

### Charts Component
- **Line Chart:** Crimes over time (full width or 2-column grid item)
- **Pie Chart:** Crime type distribution (2-column grid item)
- Chart container: `bg-white rounded-lg shadow p-6`
- Chart title: text-lg font-semibold mb-4
- Use Chart.js or Recharts with clean, professional styling

### Map View
- Full-width map container with minimum height (`min-h-[500px]`)
- Leaflet map with custom markers for crime locations
- Marker clustering for dense areas
- Info popup on marker click showing crime details
- Map container: `rounded-lg overflow-hidden shadow`

### Crime Table
- Clean table with alternating row backgrounds
- Sticky header row
- Columns: Type | Date | Location | Severity | Actions
- Pagination controls at bottom (10/20/50 items per page)
- Action buttons: Edit (icon) + Delete (icon) aligned right
- Responsive: stack to cards on mobile

### Filter Bar
- Positioned above table/charts
- Layout: Horizontal flex with `gap-4`
- Filters: Date range picker + Dropdown (Crime Type) + Range slider (Severity)
- Apply/Clear buttons aligned right
- Compact design: `py-4 px-6 bg-gray-50 rounded-lg`

### Crime Form
- Single column layout with `max-w-2xl mx-auto`
- Field groups with clear labels above inputs
- Input fields: `rounded-md border-gray-300 shadow-sm`
- Fields: Crime Type (dropdown), Date (date picker), Location (text + autocomplete suggestion), Latitude/Longitude (number inputs), Description (textarea), Severity (1-5 slider)
- Submit button: prominent, full-width or right-aligned
- Validation error messages below fields

### Buttons
- Primary: Solid with hover state
- Secondary: Outline style
- Danger (delete): Use cautiously with confirmation
- Sizes: Standard `px-4 py-2`, Large `px-6 py-3`

### Icons
**Library:** Heroicons (via CDN)
- Dashboard card icons (chart, map pin, alert)
- Action icons (edit, delete, filter)
- Navigation icons if needed

---

## Animations

**Use Sparingly:**
- Subtle hover states on interactive elements (opacity/transform)
- Smooth transitions for filter application
- Loading spinners for data fetching
- No elaborate page transitions or scroll animations

---

## Images

**No hero images required.** This is a functional dashboard—lead directly with data and statistics.

**Map integration:** Leaflet map tiles serve as the primary visual element, providing geographical context for crime data.