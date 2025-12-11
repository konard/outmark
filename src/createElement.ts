/**
 * Custom createElement function for JSX transformation
 * This allows us to intercept JSX and convert it to our internal representation
 */

import { ReactElement, ReactNode, ComponentFunction } from './types';

export function createElement(
  type: string | ComponentFunction,
  props: Record<string, any> | null,
  ...children: ReactNode[]
): ReactElement {
  const normalizedProps = props || {};

  // Filter out null/undefined children and flatten arrays
  const normalizedChildren = children
    .flat(Infinity)
    .filter(child => child !== null && child !== undefined && child !== false);

  return {
    type,
    props: {
      ...normalizedProps,
      children: normalizedChildren.length > 0 ? normalizedChildren : undefined,
    },
    children: normalizedChildren.length > 0 ? normalizedChildren : undefined,
  };
}

export function Fragment({ children }: { children?: ReactNode[] }): ReactElement {
  return {
    type: 'fragment',
    props: { children },
    children,
  };
}
