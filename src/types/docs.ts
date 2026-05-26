export interface DocsMeta {
  title: string;
  description: string;
  version: string;
  repo: string;
}

export interface ToolInput {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface Tool {
  id: string;
  name: string;
  category: string;
  requiresWrites: boolean;
  summary: string;
  description: string;
  inputs: ToolInput[];
  returns: { description: string; shape: unknown };
  example: { input: unknown; output: unknown };
}

export type ContentBlock =
  | { type: 'text'; content: string }
  | { type: 'code'; content: string };

export interface PageGroup {
  title: string;
  blocks: ContentBlock[];
}

export interface Page {
  id: string;
  title: string;
  /** Content pages: array of titled block groups */
  groups?: PageGroup[];
  /** API-reference pages: list of tool IDs to render as cards */
  toolIds?: string[];
}

export interface Section {
  id: string;
  title: string;
  pages?: Page[];
}

export interface Audience {
  id: string;
  label: string;
  sections: Section[];
}

export interface DocsData {
  meta: DocsMeta;
  tools: Tool[];
  audiences: Audience[];
}
