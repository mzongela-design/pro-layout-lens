# Plan: Professional Document Layout Templates Feature

This plan outlines the implementation of a template selection feature for quotes and invoices. It allows users to toggle between different professional layouts (Modern, Classic, Minimal) while maintaining a consistent data structure.

## Scope Summary
- Create a data model for Quote/Invoice information.
- Build multiple document layout components (Modern, Classic, Minimal).
- Implement a previewer/builder interface with a template selector.
- Ensure the UI is responsive and provides a "print-ready" view.
- Persistent selection via `localStorage` (no backend).

## Non-Goals
- Server-side PDF generation (client-side print/PDF only).
- Multi-user authentication.
- Real-time database syncing.

## Affected Areas
- `src/components/document-templates/`: New directory for layout components.
- `src/components/DocumentPreview.tsx`: Main preview component that switches between templates.
- `src/App.tsx`: Updated to include the new document builder/previewer.
- `src/types/document.ts`: Interface for document data (items, totals, client info).

## Assumptions and Open Questions
- **Assumption:** The user wants to see a live preview as they change templates.
- **Assumption:** Standard A4 or Letter sizing for print layout.
- **Question:** Should we include a mock "editor" to change the data, or just focus on the layout switching? (Plan: Include a simple editor for realism).

## Phases

### Phase 1: Data Types & Mock Data
- Define `DocumentData` interfaces (items, tax, totals, addresses).
- Create mock data for testing.
- **Owner:** `frontend_engineer`

### Phase 2: Core Layout Components
- Implement `ModernTemplate.tsx`: Bold headers, sidebar for info.
- Implement `ClassicTemplate.tsx`: Standard centered layout, serif fonts.
- Implement `MinimalTemplate.tsx`: Clean, whitespace-heavy, simple lines.
- **Owner:** `frontend_engineer`

### Phase 3: Selection & Preview UI
- Create `TemplateSelector.tsx` (radio cards or dropdown with thumbnails).
- Create `DocumentBuilder.tsx`: A side-by-side or tabbed view containing the editor and the preview.
- Integrate selection logic in `DocumentPreview.tsx`.
- **Owner:** `frontend_engineer`

### Phase 4: Polish & Print Styling
- Add `@media print` styles to `index.css` or component-specific styles to hide UI elements during printing.
- Ensure all templates handle overflow (many items) gracefully.
- **Owner:** `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build data structures, layout components, and the main UI shell.
2. quick_fix_engineer — Apply print-specific CSS and minor UI refinements.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3
- **Scope:** 
    - Define types in `src/types/document.ts`.
    - Create three distinct React components for "Modern", "Classic", and "Minimal" styles.
    - Build a main container that manages state (template choice and document content).
    - Use Tailwind CSS for styling.
- **Files:**
    - `src/types/document.ts`
    - `src/components/templates/Modern.tsx`
    - `src/components/templates/Classic.tsx`
    - `src/components/templates/Minimal.tsx`
    - `src/components/DocumentBuilder.tsx`
- **Depends on:** none
- **Acceptance criteria:** User can click between at least 3 templates and see the preview update instantly. The data (name, items, price) remains the same across templates.

### 2. quick_fix_engineer
- **Phases:** 4
- **Scope:** 
    - Add print-specific CSS rules to ensure only the document (and not the UI/Sidebar) prints.
    - Check for font consistency and spacing issues.
- **Files:**
    - `src/index.css`
    - `src/components/DocumentBuilder.tsx` (button for `window.print()`)
- **Depends on:** Phase 3
- **Acceptance criteria:** Clicking "Print" opens the browser print dialog with a clean document layout.
