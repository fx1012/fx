import katex from 'katex';

export function MathInline({ math }: { math: string }) {
  const html = katex.renderToString(math, { throwOnError: false, strict: 'ignore' });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathBlock({ math }: { math: string }) {
  const html = katex.renderToString(math, { displayMode: true, throwOnError: false, strict: 'ignore' });
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
