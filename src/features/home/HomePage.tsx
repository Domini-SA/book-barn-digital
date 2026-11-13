import { ManualSheet } from '@/features/manual/ManualSheet';
import { getManual } from '@/shared/catalog';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Faq, Notes, Price, Refund, Safety, SampleList, Shelf } from './Sections';

// Ordem do 06: folha 01 (galinheiro + carimbo) → folha 02 (seis obras) → amostra da lista → notas gerais →
// aviso de segurança entre fitas → preço → reembolso → perguntas → rodapé-carimbo.
export function HomePage() {
  return (
    <>
      <main id="content">
        <ManualSheet manual={getManual('chicken-coop')!} mode="set" sheetNo={1} />
        <Shelf />
        <SampleList />
        <Notes />
        <Safety />
        <Price />
        <Refund />
        <Faq />
      </main>
      <StickyBuyBar watch={['#hero-block', '#price']} />
    </>
  );
}
