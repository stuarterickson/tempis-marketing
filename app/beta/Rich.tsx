import type { Block, Rich } from './content';
import { StepLink } from './parts';

/** Rich text from app/beta/content.ts on a page. */
export function RichText({ rich }: { rich: Rich }) {
  return (
    <>
      {rich.map((piece, i) => {
        if (typeof piece === 'string') return <span key={i}>{piece}</span>;
        if ('b' in piece) return <strong key={i}>{piece.b}</strong>;
        return <a key={i} className="link" href={piece.link.href}>{piece.link.text}</a>;
      })}
    </>
  );
}

/** A step's paragraphs and buttons, in their order. */
export function StepBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) =>
        block.kind === 'button'
          ? <StepLink key={i} href={block.href} label={block.label} />
          : <p key={i} className={block.soft ? 'text-ink-soft' : undefined}><RichText rich={block.rich} /></p>,
      )}
    </>
  );
}
