# Website Development Plan: Bioregional Observatory Interactive Map & Database

**Created:** January 29, 2026  
**Purpose:** Comprehensive plan for building an interactive website showcasing bioregional organizations with map, table, and detail views

---

## Table of Contents

1. **[Project Overview](#project-overview)** – Vision, key requirements, and goals for the bioregional organizations interactive website.

2. **[Technical Architecture](#technical-architecture)**  – Recommended tech stack (Next.js, TypeScript, Tailwind CSS), map library options (Mapbox/Leaflet), and project structure.

3. **[Data Structure & Processing](#data-structure--processing)**  – How markdown files are structured, data processing strategy, and how to convert Obsidian vault content into website data.

4. **[Feature Specifications](#feature-specifications)**  – Detailed specifications for all features, organized by implementation part:
   
   **Part 1 Features:**
   - **[Map View](#map-view)** - Full-page terrain map with hover-only pins (no click interactions)
   - **[Table View](#table-view)** - Filterable, searchable table showing frontmatter properties only 
   - **[Navigation Menu](#navigation-menu)** - Main navigation with links to pages
   - **[Additional Pages](#additional-pages)** - About the Project, Changelog/Roadmap, and Patterns/Schema pages
   
   **Part 2 Features:**
   - **[Map View (Enhanced)](#map-view-enhanced)** - Adds click handlers to open side panel with organization details
   - **[Table View (Enhanced)](#table-view-enhanced)** - Makes organization names clickable to open detail views
   - **[Organization Detail View](#organization-detail-view)** - Side panel and full-page views with markdown content sections
   - **[Sources Table](#sources-table)** - Sources displayed at bottom of each organization page

4. **[Implementation Plan](#implementation-plan)**  – Step-by-step guide with Cursor AI prompts for building the website:
   
   - **[Part 1: Map + Table + Basic Navigation + Additional Pages](#part-1-map--table--basic-navigation--additional-pages)**  – Project setup, data processing, map component, table view, navigation, and deployment. Organizations are view-only (hover on map, display in table).
   
   - **[Part 2: Organization Detail View + Sources Table](#part-2-organization-detail-view--sources-table)**  – Add click handlers, extract markdown content, create side panel, full-page views, sources matching, and sources table display.

4. **[Future Features](#future-features)**  – Brief list of potential enhancements.

5. **[Data Management Notes](#data-management-notes)**  – How to keep data updated, workflow for adding new organizations and sources, and format guidelines.

6. **[Resources](#resources)**  

---

## Project Overview

### Vision
Create an interactive website that transforms your Obsidian vault's bioregional organization data into a publicly accessible, visually engaging platform. The site will feature:

- **Full-page terrain map** with clickable pins for organizations with coordinates
- **Toggleable view** between map and filterable table/card view
- **Detail pages** with Notion-like side panel that expands to full page
- **Sources table** automatically displayed at bottom of each organization page
- **Navigation menu** for About pages and Patterns/Schema section

### Key Requirements

1. **100+ organizations** from `4 Bioregional Organizations/` folder
2. **Conditional display**: Organizations with `location` coordinates appear on map; all appear in table
3. **Sources integration**: Each organization page shows related sources from `2 Bioregional Sources/` folder
4. **Responsive design**: Works on desktop and mobile
5. **URL routing**: Each organization has its own URL (e.g., `/organizations/accion-serrana`)
6. **Side panel → Full page**: Detail view starts as side panel, can expand to full page (like Notion)

---

## Technical Architecture

### Recommended Tech Stack

**Next.js (Recommended)**
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **Map Library:** Mapbox GL JS or Leaflet with terrain tiles
- **Data Processing:** Node.js scripts to parse markdown files
- **Deployment:** Vercel (seamless Next.js integration)
### Project Structure

```
bioregional-website/
├── app/
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Home page (map view)
│   ├── organizations/
│   │   ├── page.tsx            # Table/list view
│   │   └── [slug]/
│   │       └── page.tsx       # Individual organization page
│   ├── about/
│   │   ├── page.tsx           # About the Project
│   │   └── changelog/
│   │       └── page.tsx       # Changelog/Roadmap
│   └── patterns/
│       └── page.tsx           # Patterns/Schema section
├── components/
│   ├── Map.tsx                # Map component with pins
│   ├── OrganizationCard.tsx   # Card component for table view
│   ├── OrganizationDetail.tsx # Detail panel/page component
│   ├── SourcesTable.tsx       # Sources table component
│   └── FilterBar.tsx          # Filter controls
├── lib/
│   ├── data/
│   │   ├── organizations.ts   # Processed organization data
│   │   └── sources.ts         # Processed sources data
│   ├── parsers/
│   │   ├── markdown.ts        # Parse markdown frontmatter
│   │   └── sources.ts         # Match sources to organizations
│   └── utils.ts               # Utility functions
├── scripts/
│   ├── process-organizations.ts  # Script to parse MD files
│   └── process-sources.ts        # Script to parse source files
├── public/
│   └── data/
│       └── organizations.json    # Generated JSON (optional)
└── data/                        # Source markdown files (symlink or copy)
    ├── organizations/
    └── sources/
```

---

## Data Structure & Processing

### Current Data Format

**Organization Files** (`4 Bioregional Organizations/*.md`):
```yaml
---
id: accion-serrana
type: organization
category: Bioregional Organizer
website: https://www.accionserrana.com/
description: >
  Acción Serrana focuses on biocultural restoration...
place: Sierras Grandes, Córdoba, Argentina
location:
  - -31.4
  - -64.8
bioregional_context: >
  The Sierras Grandes of Córdoba are part of...
activities:
  - Participatory Forest Restoration
  - Monitoring, Evaluation, and Learning
patterns:
  - Ecosystem_Management_and_Regeneration
  - Ecological_Monitoring
network-affiliation:
  - "[[BioFi Project]]"
links:
  - https://youtu.be/zS367PdPNqw
status: ✅ Human Edited
---
## Background
[Markdown content...]

## Sources
[dataviewjs code block]
```

**Source Files** (`2 Bioregional Sources/*.md`):
```yaml
---
type: bioregional_source
source_title: "BioFi Field Building Call: Regenerating the Argentinian Andes"
link: https://youtu.be/zS367PdPNqw
published_date: 2024-12-18
author:
  - "[[BioFi Project]]"
description: >
  In this call, Acción Serrana and Un Árbol Más present...
related_organizations:
  - "[[Acción Serrana]]"
---
[Content...]
```

### Processing Strategy

**Step 1: Parse Markdown Files**
- Use a library like `gray-matter` (Node.js) or `front-matter` to extract frontmatter
- Parse markdown content with `remark` or `markdown-it`
- Convert to JSON structure

**Step 2: Match Sources to Organizations**
- For each organization, find sources where `related_organizations` includes the organization name
- Match by filename (without `.md` extension) or `id` field
- Normalize names (case-insensitive, handle accents/spaces)

**Step 3: Generate Data Files**
- Create TypeScript/JSON files with processed data
- Include computed fields (e.g., `hasLocation: boolean`, `sourceCount: number`)
- Structure for efficient querying

**Example Processed Organization Object:**
```typescript
interface Organization {
  id: string;
  slug: string; // URL-friendly version of name
  name: string; // From filename
  type: string;
  category: string;
  website?: string;
  description: string;
  place: string;
  location?: [number, number]; // [lat, lon] or null
  hasLocation: boolean; // Computed
  bioregional_context?: string;
  activities: string[];
  patterns: string[];
  network_affiliation: string[];
  links: string[];
  status: string;
  content: {
    background?: string; // Parsed markdown sections
    activities?: string;
    vision?: string;
  };
  sources: Source[]; // Matched sources
  sourceCount: number; // Computed
}
```

**Step 4: Build-Time vs Runtime**
- **Option A (Static):** Process at build time, generate static JSON files
- **Option B (Hybrid):** Process at build time, embed in TypeScript modules
- **Option C (Dynamic):** Process on-demand via API routes (slower, more flexible)

**Recommendation:** Option B (Hybrid) - Process at build time, import as TypeScript modules for type safety and performance.

---

## Feature Specifications

This section describes all features, organized by implementation part. Part 1 includes basic map, table, and navigation. Part 2 adds detailed organization views and sources integration.

## Part 1 Features

### Map View

**Layout:**
- Full viewport map (100vh)
- Terrain/satellite base layer (Mapbox Terrain or similar)
- Pins for organizations with coordinates
- Zoom controls
- Toggle button to switch to table view (top-right or floating)

**Map Pins:**
- Color-coded by category (e.g., Bioregional Organizer = blue, Learning Network = green)
- Show organization name on hover only
- No click interaction (detail views added in Part 2)

**Map Library Options:**
- **Mapbox GL JS:** Best terrain visualization, requires API key (free tier available)
- **Leaflet + Esri World Imagery:** Free, good terrain imagery
- **MapLibre GL JS:** Open-source fork of Mapbox, free

**Implementation Notes:**
- Use clustering for pins when zoomed out
- Maintain map state (zoom, center) when switching views

### Table View

**Layout:**
- Filterable table displaying all organizations
- Filters: Category, Type, Patterns, Has Location
- Search bar (name, description, place)
- Sort options: Name, Category, Place

**Table Columns:**
- Name (text only, not clickable)
- Category
- Place/Location
- Description (truncated from frontmatter)
- Patterns (tags from frontmatter)
- Website link

**Implementation:**
- Shows only frontmatter properties (no markdown content sections)
- Client-side filtering/sorting (fast for 100+ items)
- URL query params for filters (shareable links)
- No clickable links to detail pages (detail views added in Part 2)

### Navigation Menu

**Menu Items:**
- Home (map view)
- Organizations (table view)
- About
  - About the Project
  - Changelog/Roadmap
- Patterns/Schema

**Implementation:**
- Sticky header or sidebar
- Mobile hamburger menu
- Active state highlighting

### Additional Pages

**About Pages:**
- About the Project page
- Changelog/Roadmap page

**Patterns/Schema Page:**
- Initial content for patterns section

---

## Part 2 Features

### Map View (Enhanced)

**New Functionality:**
- Click on pin opens side panel with full organization details
- Side panel can expand to full page
- Smooth transitions when clicking pins

### Table View (Enhanced)

**New Functionality:**
- Organization names become clickable links
- Clicking opens side panel or navigates to full detail page

### Organization Detail View

**Side Panel Mode:**
- Slides in from right (or bottom on mobile)
- Fixed width (e.g., 600px desktop, full-width mobile)
- Close button (X) or click outside to close
- Scrollable content
- "Expand to Full Page" button
- Shows full organization details including markdown content sections and sources table

**Full Page Mode:**
- Full-width layout
- Same content as side panel
- Breadcrumb navigation
- Share button (optional)

**Content Sections:**
1. **Header:** Organization name, category badge, website link, status indicator
2. **Key Info:** Place/Location (with map link), description, bioregional context
3. **Activities:** List of activities (from frontmatter) + detailed sections (from markdown)
4. **Patterns:** Pattern tags (clickable to filter)
5. **Network Affiliations:** Links to related organizations
6. **Content Sections:** Background, Activities (detailed), Vision and Legacy (parsed from markdown)
7. **Sources Table:** Table with columns: Source (with link), Description, Author, sorted by published_date descending

**URL Structure:**
- Side panel: `/?org=accion-serrana` (query param)
- Full page: `/organizations/accion-serrana` (route)

**Implementation:**
- Use Next.js `useRouter` for navigation
- Animate panel slide-in/out
- Handle browser back button correctly

### Sources Table

**Display:**
- Bottom of each organization detail page
- Table format matching Obsidian output:
  - Columns: Source (with link), Description, Author
  - External link icons for source links
  - Sorted by published_date descending

**Data Matching Logic:**
- Matches sources to organizations using normalized name matching
- Handles wikilink format `[[Organization Name]]` in source files
- Case-insensitive matching with accent normalization

---

## Implementation Plan

This plan is organized into parts that can be deployed independently. Each part builds on the previous one, and you'll deploy after completing each part.

### Questions to Answer
Before starting, decide on:

1. **Map Provider:** Mapbox (API key needed) or Leaflet (free)?
2. **Data Location:** Symlink Obsidian vault or copy files?
3. **Deployment:** Netlify
4. **Domain:** Custom domain 
5. **Design:** Any specific color scheme or design preferences?
6. **Content:** Are About/Changelog pages ready or use placeholders?

---

## Part 1: Map + Table + Basic Navigation + Additional Pages

**Goal:** Create the core website with map view, table view, navigation, and static pages. **Organizations are NOT clickable in Part 1** - map pins show hover tooltips only, and table rows are not clickable. **This part only displays frontmatter properties** (id, type, category, website, description, place, location, bioregional_context, activities, patterns, network-affiliation, links, status). No markdown content sections, sources table, or detail views will be shown in Part 1.

### Step 1.1: Project Setup & Data Processing

**What to do:**
Set up the Next.js project and create scripts to process your markdown files into usable data.

**How to do it with Cursor:**

1. **Initialize Next.js project:**
   ```
   "Create a Next.js 14+ project with TypeScript and Tailwind CSS. Use the App Router. Set up the project structure with folders for components, lib, and scripts."
   ```

2. **Create TypeScript interfaces:**
   ```
   "Create TypeScript interfaces for Organization and Source based on this structure:
   
   Organization frontmatter includes: id, type, category, website, description, place, location (array of [lat, lon]), bioregional_context, activities (array), patterns (array), network-affiliation (array), links (array), status
   
   Source frontmatter includes: type, source_title, link, published_date, author (array), description, related_organizations (array)
   
   Also create a processed Organization interface that includes: slug (URL-friendly), hasLocation (boolean), and content sections parsed from markdown."
   ```

3. **Create data processing script for organizations:**
   ```
   "Create a Node.js script in scripts/process-organizations.ts that:
   - Reads all markdown files from '../data/organizations/' (or a configurable path)
   - Uses gray-matter to parse frontmatter
   - For Part 1: Only extract frontmatter properties (id, type, category, website, description, place, location, bioregional_context, activities, patterns, network-affiliation, links, status)
   - Note: Markdown content sections (Background, Activities, Vision and Legacy) will be extracted in Part 2 - update this script then to also parse content sections
   - Converts location array [lat, lon] to [number, number] or null
   - Generates slug from filename (URL-friendly version)
   - Computes hasLocation boolean
   - Outputs a TypeScript file at lib/data/organizations.ts with an exported array of Organization objects
   - Handles errors gracefully and logs progress"
   ```

4. **Create data processing script for sources:**
   ```
   "Create a Node.js script in scripts/process-sources.ts that:
   - Reads all markdown files from '../data/sources/'
   - Uses gray-matter to parse frontmatter
   - Normalizes related_organizations array (handles wikilink format [[Name]] and plain text)
   - Outputs a TypeScript file at lib/data/sources.ts with an exported array of Source objects"
   ```

5. **Test data processing:**
   - Copy a few sample markdown files to `data/organizations/` and `data/sources/`
   - Run the scripts and verify the output
   - Check that location coordinates are parsed correctly
   - Verify that frontmatter properties are extracted correctly
   - Note: Markdown content sections will be extracted in Part 2

**Considerations:**
- **Data location:** Decide whether to symlink your Obsidian vault folders or copy files. Symlinking is easier for updates but requires the vault path to be consistent.
- **Coordinate format:** Ensure your markdown files use `[latitude, longitude]` format. Test coordinates in Google Maps to verify they're correct.
- **File paths:** Adjust the paths in scripts to match your actual Obsidian vault structure.

**Cursor prompt for troubleshooting:**
```
"If you encounter errors, ask: 'What does this error mean and how do I fix it?' Paste the full error message."
```

---

### Step 1.2: Set Up Map Library & Create Map Component

**What to do:**
Choose a map library and create the full-page map component with organization pins.

**Decision needed:** Choose Mapbox (requires free API key, best terrain visualization) or Leaflet (free, good terrain with Esri tiles).

**How to do it with Cursor:**

1. **Install map library:**
   ```
   "Install [Mapbox GL JS or Leaflet] and its TypeScript types for Next.js. Also install the necessary CSS imports."
   ```

2. **Create Map component:**
   ```
   "Create a Map component at components/Map.tsx that:
   - Takes organizations array as prop (filter to only those with hasLocation: true)
   - Displays a full-viewport terrain map (100vh height)
   - Shows a pin/marker for each organization at its location coordinates
   - Color-codes pins by category (you can use different colors for different categories)
   - Shows organization name in a tooltip on hover ONLY (no click handlers)
   - Has zoom controls and fullscreen toggle
   - Uses Next.js 'use client' directive since it's interactive
   - Handles the map container ref properly for Next.js
   - Note: Click handlers for detail views will be added in Part 2"
   ```

3. **Add pin clustering (for performance):**
   ```
   "Add clustering to the map pins so when zoomed out, nearby pins cluster together. When zoomed in, individual pins appear. Use the clustering library appropriate for [Mapbox/Leaflet]."
   ```

4. **Create home page with map:**
   ```
   "Create app/page.tsx as the home page that:
   - Imports and displays the Map component
   - Imports organizations data from lib/data/organizations
   - Filters organizations to only those with hasLocation: true
   - Has a floating button or toggle in the top-right to switch to table view (we'll implement the toggle in next step)"
   ```

**Considerations:**
- **Map API key:** If using Mapbox, sign up at mapbox.com and get a free API key. Store it in `.env.local` as `NEXT_PUBLIC_MAPBOX_TOKEN`.
- **Map style:** Choose terrain style for best visualization. Mapbox has "outdoors-v12" style, Leaflet can use Esri World Imagery.
- **Pin colors:** Decide on color scheme. You can use category to determine color, or use a single color initially.

**Cursor prompt for troubleshooting:**
```
"If the map doesn't render, ask: 'Why isn't the Map component rendering? Check the console for errors.'"
```

---

### Step 1.3: Create Table View

**What to do:**
Create a filterable table view that shows all organizations (with or without coordinates). **Only display frontmatter properties** - no markdown content sections or sources.

**How to do it with Cursor:**

1. **Create table component:**
   ```
   "Create a Table component at components/OrganizationTable.tsx that:
   - Displays all organizations in a table format
   - Columns: Name (link), Category, Place, Description (truncated to ~150 chars from frontmatter), Patterns (as tags/badges from frontmatter), Website (if available)
   - Only uses frontmatter properties: name, category, place, description, patterns, website
   - Has client-side filtering by category (dropdown)
   - Has a search bar that filters by name, description, or place
   - Can sort by name (A-Z), category, or place
   - Uses Tailwind CSS for styling
   - Makes organization names clickable (will link to placeholder detail pages)
   - Shows 'No location' indicator for organizations without coordinates
   - Note: Card view will be added as a future feature"
   ```

2. **Add filter state management:**
   ```
   "Add URL query parameter support to the table so filters and search are reflected in the URL. Use Next.js useSearchParams and useRouter. This allows shareable filtered views."
   ```

3. **Create organizations page:**
   ```
   "Create app/organizations/page.tsx that:
   - Displays the OrganizationTable component
   - Imports organizations data
   - Has a button to toggle back to map view"
   ```

4. **Implement view toggle:**
   ```
   "Add a toggle button/switch that allows users to switch between map view (/) and table view (/organizations). Place it in a consistent location (header or floating button). Use Next.js Link component for navigation.
   
   Note: Card view toggle will be added as a future feature."
   ```

**Considerations:**
- **Performance:** With 100+ organizations, client-side filtering should be fast. If it's slow, pagination or virtual scrolling can be added as a future enhancement.
- **Table columns:** Start with essential columns. You can add more (like source count) in Part 2.
- **Patterns display:** Show patterns as small badges/tags. Limit to 3-4 visible, show "+X more" if needed.

**Cursor prompt for enhancements:**
```
"After basic table works, ask: 'Add pagination to the table showing 20 organizations per page' or 'Make the table rows clickable to navigate to organization pages'"
```

---

### Step 1.4: Create Navigation Component

**What to do:**
Build the main navigation menu with links to all pages.

**How to do it with Cursor:**

1. **Create navigation component:**
   ```
   "Create a Navigation component at components/Navigation.tsx that:
   - Has a sticky header with logo/site title on the left
   - Menu items: Home (map), Organizations (table), About (dropdown), Patterns
   - About dropdown shows: About the Project, Changelog/Roadmap
   - Has a mobile hamburger menu that works on small screens
   - Highlights active page/route
   - Uses Next.js Link components for navigation
   - Uses Tailwind CSS for styling"
   ```

2. **Add to root layout:**
   ```
   "Update app/layout.tsx to include the Navigation component. Make sure it appears on all pages."
   ```

**Considerations:**
- **Mobile menu:** Hamburger menu should slide in from side or drop down. Test on mobile devices.
- **Active state:** Use Next.js `usePathname` to highlight the current page.
- **Logo/Title:** Decide on site name and add a simple logo or text logo.

**Cursor prompt for mobile:**
```
"If mobile menu doesn't work well, ask: 'Improve the mobile navigation menu to be more user-friendly'"
```

---

### Step 1.5: Create Additional Pages (About, Changelog, Patterns)

**What to do:**
Create the static content pages for About, Changelog, and Patterns sections.

**How to do it with Cursor:**

1. **Create About page:**
   ```
   "Create app/about/page.tsx with:
   - A clean layout using Tailwind CSS
   - Placeholder content or your actual 'About the Project' content
   - Proper typography and spacing
   - Markdown-like content structure"
   ```

2. **Create Changelog page:**
   ```
   "Create app/about/changelog/page.tsx with:
   - A changelog/roadmap layout
   - Your changelog content or placeholder
   - Date-based entries if applicable"
   ```

3. **Create Patterns page:**
   ```
   "Create app/patterns/page.tsx with:
   - Initial content for the Patterns/Schema section
   - Placeholder or your actual patterns content
   - Consider how this might link to organizations in the future"
   ```

**Considerations:**
- **Content:** Prepare your content for these pages, or use placeholders that you'll update later.
- **Design:** Keep these pages consistent with the rest of the site's design.
- **Future:** Patterns page might eventually link to organizations that use specific patterns.

**Cursor prompt for content:**
```
"If you need help formatting content, ask: 'Format this markdown content into a nice React page layout'"
```

---

### Step 1.6: Deploy Part 1

**What to do:**
Deploy the website so you have a working version with map, table, and navigation.

**How to do it with Cursor:**

1. **Prepare for deployment:**
   ```
   "Help me prepare this Next.js app for deployment on Vercel. Check for any build errors and ensure environment variables are documented."
   ```

2. **Set up Vercel:**
   - Create account at vercel.com
   - Connect your GitHub repository (or deploy via CLI)
   - Add environment variables (e.g., `NEXT_PUBLIC_MAPBOX_TOKEN` if using Mapbox)

3. **Deploy:**
   ```
   "Create a README.md with deployment instructions and how to set up environment variables. Also document how to run the data processing scripts before building."
   ```

4. **Test deployment:**
   - Verify map loads correctly
   - Test navigation between pages
   - Check that table filtering works
   - Test on mobile devices

**Considerations:**
- **Build process:** You may need to run data processing scripts before building, or integrate them into the build process.
- **Environment variables:** Document all required environment variables in README.
- **Data updates:** For now, you'll need to rebuild/redeploy when data changes. Future automation can be added later.

**Cursor prompt for deployment issues:**
```
"If deployment fails, ask: 'Why is the build failing?' and paste the build error"
```

---

## Part 2: Organization Detail View + Sources Table

**Goal:** Build out the full organization detail view with side panel, full page, markdown content sections, and sources table. This part will:
- Extract and display markdown content sections (Background, Activities, Vision and Legacy)
- Create side panel component that slides in from map/table
- Create full page detail view
- Implement sources matching and display sources table
- Add "Expand to Full Page" functionality

### Step 2.1: Add Click Handlers to Map & Table

**What to do:**
Make organizations clickable. Map pins and table rows will open side panel or navigate to detail pages.

**How to do it with Cursor:**

1. **Add click handlers to map pins:**
   ```
   "Update the Map component so when a pin is clicked, it opens a side panel or navigates to /organizations/[slug] using Next.js router. The slug should come from the organization's slug field."
   ```

2. **Add click handlers to table rows:**
   ```
   "Make table rows clickable so clicking an organization name or row opens side panel or navigates to /organizations/[slug]"
   ```

---

### Step 2.2: Update Data Processing for Content Sections

**What to do:**
Update the data processing script to extract markdown content sections (Background, Activities, Vision and Legacy) in addition to frontmatter.

**How to do it with Cursor:**

1. **Update organization processing script:**
   ```
   "Update scripts/process-organizations.ts to:
   - Extract markdown content sections: Background, Activities (detailed sections), Vision and Legacy
   - Parse markdown content using remark or markdown-it
   - Store content sections in organization.content object
   - Keep all existing frontmatter extraction
   - Regenerate lib/data/organizations.ts with content sections included"
   ```

**Considerations:**
- Content sections are separated by `##` headings in markdown
- Some organizations may not have all sections
- Store raw markdown or parsed HTML (recommend raw markdown, parse in React)

---

### Step 2.3: Create Side Panel Component

**What to do:**
Build a side panel that slides in when an organization is clicked, showing full organization details including markdown content sections.

**How to do it with Cursor:**

1. **Create side panel component:**
   ```
   "Create a SidePanel component at components/SidePanel.tsx that:
   - Slides in from the right on desktop (or bottom on mobile)
   - Fixed width of 600px on desktop, full-width on mobile
   - Has a close button (X) in the top-right
   - Can be closed by clicking outside the panel (overlay)
   - Shows organization details: name, category badge, website link, description, place, activities list, patterns tags
   - Is scrollable for long content
   - Uses smooth slide-in animation
   - Uses Next.js 'use client' directive"
   ```

2. **Add panel state management:**
   ```
   "Update the home page and organizations page to:
   - Use URL query parameter ?org=slug to control panel visibility
   - When ?org=slug is present, show the SidePanel with that organization
   - When panel is closed, remove the query parameter
   - Handle browser back button correctly"
   ```

3. **Parse and display markdown content:**
   ```
   "Update SidePanel to display parsed markdown content sections:
   - Background section (if exists in organization.content.background)
   - Activities sections (if exists in organization.content.activities)
   - Vision section (if exists in organization.content.vision)
   - Use a markdown renderer like react-markdown or marked to render the markdown as HTML
   - Style the rendered content with Tailwind CSS"
   ```

**Considerations:**
- **Mobile behavior:** On mobile, side panel might be better as a bottom sheet or full-screen modal.
- **Content parsing:** Ensure your data processing script extracts markdown sections correctly.
- **Styling:** Match the Obsidian styling as closely as possible for familiarity.

**Cursor prompt for markdown:**
```
"If markdown isn't rendering correctly, ask: 'Fix the markdown rendering to properly display headings, lists, and links'"
```

---

### Step 2.4: Implement "Expand to Full Page" Functionality

**What to do:**
Add a button in the side panel that expands the view to a full page (like Notion).

**How to do it with Cursor:**

1. **Add expand button:**
   ```
   "Add an 'Expand to Full Page' button to the SidePanel component. When clicked, it should navigate to /organizations/[slug] using Next.js router."
   ```

2. **Create full page detail view:**
   ```
   "Update app/organizations/[slug]/page.tsx to:
   - Display the same content as SidePanel but in a full-width layout
   - Include breadcrumb navigation (Home > Organizations > [Org Name])
   - Have a 'Back' button or link
   - Use the same content sections and styling as SidePanel
   - Be responsive for mobile"
   ```

3. **Handle URL transitions:**
   ```
   "Ensure smooth transitions: when expanding from side panel to full page, the content should appear seamlessly. Consider using Next.js router with shallow routing or maintaining scroll position."
   ```

**Considerations:**
- **Consistent styling:** Full page should look like the side panel, just wider.
- **Navigation:** Users should be able to easily go back to map/table view.
- **Mobile:** On mobile, full page might be the default (no side panel).

**Cursor prompt for transitions:**
```
"If the transition feels jarring, ask: 'Smooth the transition between side panel and full page view'"
```

---

### Step 2.5: Create Sources Matching Logic

**What to do:**
Implement the logic to match sources to organizations, replicating the Obsidian dataviewjs functionality.

**How to do it with Cursor:**

1. **Create source matching utility:**
   ```
   "Create a utility function at lib/utils/sources.ts that:
   - Takes an organization (with name and id) and all sources array
   - Matches sources where the organization name or id appears in source.related_organizations
   - Handles wikilink format [[Organization Name]] by extracting the name
   - Normalizes names (case-insensitive, handles accents, removes non-breaking spaces)
   - Returns matched sources sorted by published_date descending
   
   Use this normalization function:
   - Remove [[ and ]] brackets
   - Replace non-breaking spaces with regular spaces
   - Normalize unicode (NFC)
   - Trim and lowercase
   "
   ```

2. **Test matching logic:**
   - Test with a few organizations that have sources
   - Verify that wikilink format [[Name]] matches correctly
   - Check that normalization handles accents and case differences

**Considerations:**
- **Matching accuracy:** The matching must be exact (after normalization) to avoid false matches.
- **Performance:** Matching should be fast. Consider pre-computing matches during data processing.
- **Edge cases:** Handle organizations with no sources, sources with no related_organizations field, etc.

**Cursor prompt for debugging:**
```
"If sources aren't matching correctly, ask: 'Debug the source matching logic. Test with organization [name] and verify it finds sources correctly'"
```

---

### Step 2.6: Create Sources Table Component

**What to do:**
Build the sources table component that matches the Obsidian table format.

**How to do it with Cursor:**

1. **Create SourcesTable component:**
   ```
   "Create a SourcesTable component at components/SourcesTable.tsx that:
   - Takes an organization and all sources as props
   - Uses the matching utility to find related sources
   - Displays a table with columns: Source (with external link), Description, Author
   - Source column shows the source_title as a clickable link (opens in new tab)
   - Adds an external link icon next to source links
   - Author column shows author(s) as a list or comma-separated
   - Sorts by published_date descending (newest first)
   - Matches the Obsidian table styling (dark theme style with purple links)
   - Shows 'No sources available' message if no sources found
   - Uses Tailwind CSS for styling"
   ```

2. **Add to detail views:**
   ```
   "Add the SourcesTable component to both SidePanel and the full page detail view ([slug]/page.tsx). Place it at the bottom of the content, after all other sections."
   ```

3. **Style to match Obsidian:**
   ```
   "Style the SourcesTable to match the Obsidian dark theme appearance:
   - Dark background for table
   - Light text for content
   - Purple/blue links for source titles
   - External link icons in grey
   - Subtle borders and spacing"
   ```

**Considerations:**
- **Table styling:** Match the Obsidian table as closely as possible for consistency.
- **External links:** All source links should open in a new tab (`target="_blank"` with `rel="noopener noreferrer"`).
- **Author display:** Handle both single authors and arrays of authors.
- **Empty state:** Show a helpful message when no sources are available.

**Cursor prompt for styling:**
```
"If the table doesn't match Obsidian style, ask: 'Update the SourcesTable styling to better match this Obsidian table design' and reference the image"
```

---

### Step 2.7: Enhance Detail View Content

**What to do:**
Improve the detail view to show all organization information in a well-organized layout.

**How to do it with Cursor:**

1. **Organize content sections:**
   ```
   "Update the detail view (both SidePanel and full page) to organize content into clear sections:
   - Header: Name, category badge, website link, status indicator
   - Key Info: Place (with map link if coordinates exist), description, bioregional context
   - Activities: List of activities, with expandable content sections if available
   - Patterns: Pattern tags (make them visually distinct)
   - Network Affiliations: List of network affiliations
   - Content Sections: Background, Activities (detailed), Vision and Legacy
   - Sources Table: At the bottom
   
   Use proper spacing, typography, and visual hierarchy."
   ```

2. **Add map link for organizations with coordinates:**
   ```
   "For organizations with location coordinates, add a 'View on Map' link that scrolls to the map and highlights that organization's pin."
   ```

3. **Handle missing data gracefully:**
   ```
   "Ensure the detail view handles missing fields gracefully:
   - Don't show sections that have no data
   - Show placeholders or 'Not available' only when necessary
   - Handle empty arrays (activities, patterns, etc.)"
   ```

**Considerations:**
- **Content length:** Some organizations have extensive content. Ensure scrolling works well.
- **Visual hierarchy:** Use headings, spacing, and typography to make content scannable.
- **Links:** Make website links, map links, and pattern links (future) clearly clickable.

**Cursor prompt for layout:**
```
"If the layout feels cluttered, ask: 'Improve the spacing and visual hierarchy of the organization detail view'"
```

---

### Step 2.8: Deploy Part 2

**What to do:**
Deploy the updated website with detail views and sources table.

**How to do it with Cursor:**

1. **Test all functionality:**
   - Click organizations on map → side panel opens
   - Expand side panel to full page
   - Navigate directly to organization URLs
   - Verify sources table appears and matches correctly
   - Test on mobile devices

2. **Fix any issues:**
   ```
   "Review the code for any bugs or issues. Test edge cases like organizations without sources, without locations, with very long content, etc."
   ```

3. **Deploy:**
   - Push changes to repository
   - Vercel will auto-deploy (or trigger manual deploy)
   - Verify all features work in production

**Considerations:**
- **Data updates:** If you've updated markdown files, re-run data processing scripts before deploying.
- **Performance:** Check that detail pages load quickly. Consider adding loading states if needed.

**Cursor prompt for testing:**
```
"Before deploying, ask: 'Test this component with edge cases: organization with no sources, organization with no location, organization with very long content'"
```

---

## Future Features

After completing Parts 1 and 2, the following enhancements could be considered:

- **Card View Toggle:** Add an option to view organizations as cards instead of a table, with a responsive grid layout
- **Global Search:** Implement a search bar in navigation that searches across all organizations with dropdown results
- **Advanced Filtering:** Add pattern filters, location filters, and improved filter UI
- **Performance Optimizations:** Code splitting, lazy loading, pagination or virtual scrolling for large lists
- **Enhanced Mobile Experience:** Improved touch interactions, mobile-optimized map controls, better responsive layouts
- **Loading States & Error Handling:** Skeleton loaders, error boundaries, custom 404 pages
- **Analytics:** Track which organizations are viewed most, user interactions
- **Automated Data Updates:** CI/CD pipeline for automatic rebuilds when markdown files change

---

## Data Management Notes

### Keeping Data Updated

1. **When adding new organizations:**
   - Add markdown file to `4 Bioregional Organizations/`
   - Ensure frontmatter is complete
   - Include `location: [lat, lon]` if coordinates available
   - Run data processing scripts
   - Rebuild and deploy

2. **When adding new sources:**
   - Add markdown file to `2 Bioregional Sources/`
   - Ensure `related_organizations` field includes organization name(s)
   - Use exact filename (without `.md`) or `id` field
   - Can use wikilink format: `[[Organization Name]]`
   - Run data processing scripts
   - Rebuild and deploy

3. **Coordinate format:**
   - Use decimal degrees: `[latitude, longitude]`
   - Example: `[-31.4, -64.8]` for Argentina
   - Verify in Google Maps before adding

### Data Processing Workflow

1. Update markdown files in Obsidian vault
2. Run `npm run process-data` (or whatever script you create)
3. Verify generated data files look correct
4. Build and test locally: `npm run build && npm start`
5. Deploy to production

### Code Style Preferences

- Use TypeScript (strict mode)
- Use functional components with hooks
- Prefer Tailwind CSS for styling
- Use shadcn/ui components when possible
- Add comments for complex logic
- Follow Next.js best practices

### Testing Strategy

- Test with sample data first (5-10 organizations)
- Then test with full dataset (100+ organizations)
- Test edge cases: no location, no sources, long content
- Test on different screen sizes
- Test in different browsers

---

## Resources

- **Next.js Docs:** https://nextjs.org/docs
- **Mapbox GL JS:** https://docs.mapbox.com/mapbox-gl-js/
- **Leaflet:** https://leafletjs.com/
- **Tailwind CSS:** https://tailwindcss.com/
- **shadcn/ui:** https://ui.shadcn.com/
- **gray-matter:** https://github.com/jonschlinkert/gray-matter
- **react-markdown:** https://github.com/remarkjs/react-markdown
