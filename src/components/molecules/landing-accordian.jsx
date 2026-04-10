import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../ui/accordion"

export const LandingAccordian = () => {
    return (
        <Accordion type="multiple" collapsible className="w-full md:px-11">
            <AccordionItem value="item-1">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
            <AccordionTrigger>
                Do I need an account to use the app?
            </AccordionTrigger>
            <AccordionContent>
                Yes. Creating an account allows you to manage your URLs, view
                analytics, and customize your short URLs.
            </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
            <AccordionTrigger>
                What analytics are available for my shortened URLs?
            </AccordionTrigger>
            <AccordionContent>
                You can view the number of clicks, geolocation data of the clicks
                and device types (mobile/desktop) for each of your shortened URLs.
            </AccordionContent>
            </AccordionItem>
        </Accordion>)
}