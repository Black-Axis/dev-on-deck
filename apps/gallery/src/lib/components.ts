// Loads every Component's metadata, markup and docs from the repo-root components/ folder.
// The Gallery never hand-writes Component data: it is all generated from here (ADR-0006).
import type { MarkdownInstance } from 'astro';

export interface ComponentMeta {
  name: string;
  title: string;
  version: string;
  status: 'draft' | 'stable' | 'deprecated';
  description: string;
  whenToUse: string[];
  whenNotToUse: string[];
  variants: Record<string, { values: string[]; default: string; description: string }>;
  states: { name: string; attribute: string; description: string }[];
  parts: { name: string; selector: string; description: string; slot?: boolean }[];
  tokens: string[];
  a11y: { role: string; keyboard: { keys: string; action: string }[]; aria: string[]; notes: string[] };
  dependencies: { components: string[]; helpers: string[]; icons: string[]; tokens: string[] };
  files: { html: string; css: string; ts?: string };
  examples: { title: string; html: string }[];
  related: string[];
}

export interface GalleryComponent {
  meta: ComponentMeta;
  html: string;
  docs: MarkdownInstance<Record<string, unknown>> | undefined;
}

const metas = import.meta.glob<ComponentMeta>('../../../../components/*/*.meta.json', {
  eager: true,
  import: 'default',
});
const markup = import.meta.glob<string>('../../../../components/*/*.html', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const docs = import.meta.glob<MarkdownInstance<Record<string, unknown>>>('../../../../components/*/*.md', {
  eager: true,
});

const folderOf = (path: string): string => path.split('/').at(-2) ?? '';

export function getComponents(): GalleryComponent[] {
  return Object.entries(metas)
    .map(([path, meta]) => {
      const folder = folderOf(path);
      const html = Object.entries(markup).find(([p]) => folderOf(p) === folder && p.endsWith(`/${meta.files.html}`));
      const doc = Object.entries(docs).find(([p]) => folderOf(p) === folder);
      return { meta, html: html?.[1] ?? '', docs: doc?.[1] };
    })
    .sort((a, b) => a.meta.title.localeCompare(b.meta.title));
}
