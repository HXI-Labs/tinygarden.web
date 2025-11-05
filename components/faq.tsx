import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const faqData = [
    {
      question: "How does Beaucoup work? ",
      answer:
        "When a buyer wants to purchase a product from a vendor, the vendor creates a payment link on Beaucoup. The vendor then send the link to the buyer. When the user pays, a unique “Transaction link” and a ”Dispute Link” is sent to the buyer. The money paid by the buyer is held in escrow by Beaucoup until the transaction is satisfactorily completed. Once completed, the buyer confirms and the funds are released to the vendor. In the event of unsatisfactory delivery, the buyer is able to log a dispute claim using their Dispute Link. Beaucoup then steps in to mediate the resolution of the dispute.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Standard shipping typically takes 3-5 business days within the continental US. International shipping can take 7-14 business days depending on the destination.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location. You can check specific rates at checkout.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order ships, you'll receive a tracking number via email. You can use this number to track your package on our website or the carrier's site.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Mobile Money, Visa, MasterCard, American Express), and Apple Pay. All payments are securely processed.",
    },
    {
      question: "How much does it cost to use Beaucoup?",
      answer: "Midddleman charges a 2.5% transaction fee.",
    },
    {
      question: "How is the payment settlement done?",
      answer:
        "Payment settlement occurs once the buyer confirms receipt of the product or service. The funds are then released to the seller the start of the following business day.",
    },
    {
      question: "Are there any limits on transaction amounts?",
      answer:
        "Yes, there may be minimum and maximum transaction limits depending on the type of escrow service used. Please refer to our terms for specific details.",
    },
    {
      question: "How can I cancel a transaction?",
      answer:
        "To cancel a transaction, you must contact our support team before the seller has fulfilled their obligation. If the transaction is already in progress, cancellation may not be possible.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index: any) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 text-white mt-10">
      <h2 className="text-3xl font-bold mb-12 text-center">
        Frequently asked questions
      </h2>

      <div className="space-y-6 -mt-4">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-100 last:border-none"
          >
            <button
              onClick={() => toggleQuestion(index)}
              className="w-full py-4 text-left flex justify-between items-center group"
            >
              <span className="text-2xl text-white group-hover:text-gray-300 transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                className={`transform transition-transform duration-300 text-gray-400 group-hover:text-gray-600 ${
                  activeIndex === index ? "rotate-180" : ""
                }`}
                size={20}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeIndex === index
                  ? "max-h-48 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="pb-6 mb-5 text-gray-100">{faq.answer}</div>
            </div>
            <div className="h-5" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
