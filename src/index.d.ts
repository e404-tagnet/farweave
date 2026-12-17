export type Segment = [cssClass: string, text: string, href?: string];
export interface Link { key: string; label: string; to: string }
export interface Layout { lines: Segment[][]; links: Link[]; cols: number }
export type Block =
  | { type: "heading"; text: string }
  | { type: "field"; key: string; value: string; source?: string }
  | { type: "text"; text: string }
  | { type: "note"; text: string }
  | { type: "links"; items: { label: string; to: string }[] };
export interface Page {
  farweave: "0.1"; route: string; title?: string; updated?: string;
  grid?: { cols: number }; blocks: Block[];
}
export function layout(page: Page, opts?: { cols?: number }): Layout;
export function wrap(text: string, width: number): string[];
export function toHTML(result: Layout, label?: string): string;
export function esc(s: string): string;
export const SCHEMA_VERSION: "0.1";
