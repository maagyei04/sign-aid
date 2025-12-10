"use client"

import { Accordion, AccordionItem } from "@/components/ui/accordion"

export function FAQ() {
    return (
        <section id="faq" className="bg-muted/50 py-24 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Frequently asked questions</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                        Common questions about SignAid.
                    </p>
                </div>
                <div className="mx-auto max-w-[800px]">
                    <Accordion>
                        <AccordionItem value="item-1" trigger="Is SignAid HIPAA compliant?">
                            Yes, SignAid is fully HIPAA compliant. We sign Business Associate Agreements (BAA) and ensure all data is encrypted in transit and at rest.
                        </AccordionItem>
                        <AccordionItem value="item-2" trigger="How accurate is the translation?">
                            Our AI models are trained on thousands of hours of sign language data and achieve over 95% accuracy in clinical settings.
                        </AccordionItem>
                        <AccordionItem value="item-3" trigger="Do I need special hardware?">
                            No, SignAid works with standard webcams and microphones on laptops, tablets, and smartphones.
                        </AccordionItem>
                        <AccordionItem value="item-4" trigger="Can I try it for free?">
                            Yes, we offer a free tier for individuals to test the platform with limited hours per month.
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </section>
    )
}
