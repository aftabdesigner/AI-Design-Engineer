declare module '*.mdx' {
  import type { MDXProps } from 'mdx/types';
  import type { WorkMeta } from '@/types/work';

  export const meta: WorkMeta;
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
