import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <Accordion type="single" collapsible defaultValue="faq-0" className="flex flex-col gap-3">
      {faqs.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`faq-${index}`}
          className="rounded-xl border border-brand-100 bg-white px-5 last:border-b data-[state=open]:border-brand-300 data-[state=open]:shadow-sm"
        >
          <AccordionTrigger className="py-5 text-left text-base font-semibold text-brand-950 hover:no-underline">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
