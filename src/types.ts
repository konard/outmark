/**
 * Core types for Outmark - React to Markdown converter
 */

export type ReactNode = string | number | boolean | null | undefined | ReactElement | ReactNode[];

export interface ReactElement {
  type: string | ComponentFunction;
  props: Record<string, any>;
  children?: ReactNode[];
}

export type ComponentFunction = (props: any) => ReactElement | string | null;

export interface RenderContext {
  listDepth: number;
  inTable: boolean;
  tableColumnCount: number;
}
