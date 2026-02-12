"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is BNSC free to use?",
    answer:
      "Yes! BNSC offers a free Starter plan that includes up to 10 property listings, basic search filters, and mobile app access. You can upgrade to our Professional or Enterprise plans for more features.",
  },
  {
    question: "How do I list my property on BNSC?",
    answer:
      "Simply download the app, create an account, and tap the 'Add Listing' button. You can upload photos, add property details, set your price, and publish in minutes. Our intuitive interface guides you through each step.",
  },
  {
    question: "Can I schedule property viewings through the app?",
    answer:
      "Absolutely! BNSC features an integrated booking system that allows potential buyers to schedule viewings directly. You'll receive instant notifications and can manage all your appointments from the dashboard.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Yes, security is our top priority. All transactions are protected with bank-grade encryption, and we never store your full payment details on our servers. We comply with all relevant data protection regulations.",
  },
  {
    question: "What areas does BNSC cover?",
    answer:
      "BNSC currently focuses on the Miri and Sarawak real estate markets. We're actively expanding to cover more regions across Malaysia. Stay tuned for updates!",
  },
  {
    question: "How can I contact support?",
    answer:
      "Our support team is available 24/7. You can reach us through the in-app chat, email us at support@bnsc.app, or call our hotline. Professional and Enterprise users also have access to priority support.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Got questions? We&apos;ve got answers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
