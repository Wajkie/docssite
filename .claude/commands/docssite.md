# /docssite

Generate or update the `docs/docs.json` file that powers the docssite for this project.

## What is the docssite?

The docssite is a standalone Vite+React app (`github.com/Wajkie/docssite`) that renders a documentation website entirely from a single `docs.json` file. No React knowledge needed — edit the JSON, and the site updates.

Run it locally:
```bash
cd /path/to/docssite
DOCS_PATH=/path/to/your/project/docs/docs.json npm run dev
# or, if docs/docs.json is inside the docssite folder:
npm run dev
```

## Schema

The full type is `DocsData`:

```typescript
{
  meta: {
    title: string        // shown in header and nav brand
    description: string  // subtitle under the title
    version: string      // e.g. "1.0.0"
    repo: string         // link shown in header chips
  }

  tools: Tool[]          // flat list, referenced by id from pages

  audiences: Audience[]  // one tab per audience in the nav
}
```

### Tool (API card)

```typescript
{
  id: string             // unique, referenced in page.toolIds
  name: string           // e.g. "engine.start()"
  category: string       // used for grouping, not rendered
  requiresWrites: boolean
  summary: string        // one line, bold
  description: string    // 2-3 sentences
  inputs: {
    name: string
    type: string
    required: boolean
    description: string
  }[]
  returns: { description: string; shape: unknown }
  example: { input: unknown; output: unknown }
}
```

### Audience

```typescript
{
  id: string     // e.g. "developer", "business"
  label: string  // tab label shown in nav
  sections: Section[]
}
```

### Section

```typescript
{
  id: string     // used as anchor href in nav
  title: string  // shown in nav and as section header
  pages: Page[]
}
```

### Page — two modes

**Content page** (text + code blocks):
```json
{
  "id": "quick-start",
  "title": "Quick Start",
  "groups": [
    {
      "title": "Installation",
      "blocks": [
        { "type": "text", "content": "Install the package with npm." },
        { "type": "code", "content": "npm install my-package" }
      ]
    }
  ]
}
```

**API reference page** (renders tool cards):
```json
{
  "id": "api-engine",
  "title": "BaseEngine",
  "toolIds": ["engine_start", "engine_stop", "engine_getService"]
}
```

A page can have both `groups` and `toolIds`.

## How to write docs for a project

1. Read the project's public API (TypeScript types, exported classes, methods).
2. Create one `Tool` entry per public method — `id` is camelCase or snake_case, `name` is the call signature.
3. Organise sections logically: Overview → Quick Start → (feature guides) → API Reference.
4. API Reference section: one page per class or major module, listing `toolIds` for all its methods.
5. Add a second audience (e.g. `"id": "business"`, `"label": "Overview"`) with a plain-language summary if the project has non-developer stakeholders.

## Tips

- Keep `summary` to one sentence (it's the bold line on the card).
- `description` should explain *when* and *why*, not just *what*.
- `groups[].title` renders as a small uppercase heading — use it to break up long pages.
- `requiresWrites: true` adds a red "requires writes" badge to the card.
- Tools not referenced by any `toolIds` are silently ignored — safe to define extras.
