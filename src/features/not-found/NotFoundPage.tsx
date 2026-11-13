import { getManual } from '@/shared/catalog';
import { notFound } from '@/shared/content';
import { ButtonLink, cn, container, Drawing, Eyebrow } from '@/shared/design-system';

/** 404 (06): "Part not found." com a cerca explodida e o caminho de volta aos seis. `noindex` é marcado no App. */
export function NotFoundPage() {
  const fence = getManual('field-fence')!;
  return (
    <main
      id="content"
      className={cn(
        container,
        'grid min-h-[calc(100svh-4.5rem)] items-center gap-12 pt-10 pb-20 md:pt-16 lg:grid-cols-2',
      )}
    >
      <div>
        <Eyebrow>{notFound.eyebrow}</Eyebrow>
        <h1 className="mt-4 code text-display">{notFound.title}</h1>
        <p className="mt-6 max-w-[34rem] text-body-l">{notFound.body}</p>
        <ButtonLink href="/manuals" className="mt-8">
          {notFound.cta}
        </ButtonLink>
      </div>
      <Drawing
        name={fence.drawing}
        label={notFound.drawingA11y}
        draw
        className="mx-auto w-full max-w-[20rem] lg:max-w-[24rem]"
      />
    </main>
  );
}
