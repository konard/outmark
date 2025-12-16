/**
 * Exported React-like components for markdown generation
 * These provide a cleaner API for users
 */

import { createElement } from './createElement';
import { ReactElement, ReactNode } from './types';

// Heading components
export const Heading = (props: { level: number; children?: ReactNode }): ReactElement =>
  createElement('Heading', { level: props.level }, props.children);

export const Heading1 = (props: { children?: ReactNode }): ReactElement =>
  createElement('Heading1', null, props.children);

export const Heading2 = (props: { children?: ReactNode }): ReactElement =>
  createElement('Heading2', null, props.children);

export const Heading3 = (props: { children?: ReactNode }): ReactElement =>
  createElement('Heading3', null, props.children);

export const Heading4 = (props: { children?: ReactNode }): ReactElement =>
  createElement('Heading4', null, props.children);

export const Heading5 = (props: { children?: ReactNode }): ReactElement =>
  createElement('Heading5', null, props.children);

export const Heading6 = (props: { children?: ReactNode }): ReactElement =>
  createElement('Heading6', null, props.children);

// Aliases for HTML-style
export const h1 = Heading1;
export const h2 = Heading2;
export const h3 = Heading3;
export const h4 = Heading4;
export const h5 = Heading5;
export const h6 = Heading6;

// Text formatting
export const Paragraph = (props: { children?: ReactNode }): ReactElement =>
  createElement('Paragraph', null, props.children);

export const Bold = (props: { children?: ReactNode }): ReactElement =>
  createElement('Bold', null, props.children);

export const Italic = (props: { children?: ReactNode }): ReactElement =>
  createElement('Italic', null, props.children);

export const Emphasis = Italic;

export const InlineCode = (props: { children?: ReactNode }): ReactElement =>
  createElement('InlineCode', null, props.children);

export const Strikethrough = (props: { children?: ReactNode }): ReactElement =>
  createElement('Strikethrough', null, props.children);

// HTML-style aliases
export const p = Paragraph;
export const b = Bold;
export const strong = Bold;
export const i = Italic;
export const em = Italic;
export const code = InlineCode;
export const s = Strikethrough;
export const del = Strikethrough;

// Line breaks and separators
export const LineBreak = (): ReactElement => createElement('LineBreak', null);
export const HorizontalRule = (): ReactElement => createElement('HorizontalRule', null);
export const br = LineBreak;
export const hr = HorizontalRule;

// Lists
export const UnorderedList = (props: { children?: ReactNode }): ReactElement =>
  createElement('UnorderedList', null, props.children);

export const OrderedList = (props: { children?: ReactNode }): ReactElement =>
  createElement('OrderedList', null, props.children);

export const ListItem = (props: { children?: ReactNode }): ReactElement =>
  createElement('ListItem', null, props.children);

export const ul = UnorderedList;
export const ol = OrderedList;
export const li = ListItem;

// Links and images
export const Link = (props: { href: string; children?: ReactNode }): ReactElement =>
  createElement('Link', { href: props.href }, props.children);

export const Image = (props: { src: string; alt?: string }): ReactElement =>
  createElement('Image', { src: props.src, alt: props.alt || '' });

export const a = Link;
export const img = Image;

// Code blocks
export const CodeBlock = (props: { language?: string; children?: ReactNode }): ReactElement =>
  createElement('CodeBlock', { language: props.language || '' }, props.children);

export const pre = CodeBlock;

// Blockquote
export const Blockquote = (props: { children?: ReactNode }): ReactElement =>
  createElement('Blockquote', null, props.children);

export const blockquote = Blockquote;

// Tables
export const Table = (props: { children?: ReactNode }): ReactElement =>
  createElement('Table', null, props.children);

export const TableHead = (props: { children?: ReactNode }): ReactElement =>
  createElement('TableHead', null, props.children);

export const TableBody = (props: { children?: ReactNode }): ReactElement =>
  createElement('TableBody', null, props.children);

export const TableRow = (props: { children?: ReactNode }): ReactElement =>
  createElement('TableRow', null, props.children);

export const TableHeader = (props: { children?: ReactNode }): ReactElement =>
  createElement('TableHeader', null, props.children);

export const TableCell = (props: { children?: ReactNode }): ReactElement =>
  createElement('TableCell', null, props.children);

export const table = Table;
export const thead = TableHead;
export const tbody = TableBody;
export const tr = TableRow;
export const th = TableHeader;
export const td = TableCell;
