"use client"

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const SupportPage = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const faqData = [
    {
      question: "How do I add a new plant to my garden?",
      answer:
        "To add a new plant, tap the '+' button on the home screen. You can search for your plant by name or browse through our plant library. Once you find your plant, add it to your garden and start tracking its care.",
    },
    {
      question: "How often should I water my plants?",
      answer:
        "Watering frequency depends on the type of plant, season, and environment. TinyGarden provides personalized watering reminders based on your plant's specific needs. You can also manually adjust the schedule in the plant's care settings.",
    },
    {
      question: "Can I track multiple plants?",
      answer:
        "Yes! TinyGarden is designed to help you manage multiple plants. You can add as many plants as you'd like to your garden and track each one individually with personalized care schedules.",
    },
    {
      question: "How do I set up care reminders?",
      answer:
        "Care reminders are automatically set up when you add a plant based on its specific needs. You can customize these reminders in each plant's settings, adjusting watering, fertilizing, and other care schedules to match your routine.",
    },
    {
      question: "What if I can't find my plant in the library?",
      answer:
        "If your plant isn't in our library, you can still add it manually. Enter the plant name and set up custom care schedules. You can also contact us to suggest adding your plant to our database.",
    },
    {
      question: "How do I track my plant's growth?",
      answer:
        "You can track your plant's growth by taking photos and adding notes in the plant's profile. TinyGarden allows you to create a visual timeline of your plant's progress, helping you see how it's thriving over time.",
    },
    {
      question: "Is TinyGarden available on Android?",
      answer:
        "Currently, TinyGarden is available on iOS through TestFlight. We're working on an Android version and will announce its release soon. Stay tuned for updates!",
    },
    {
      question: "How do I delete a plant from my garden?",
      answer:
        "To remove a plant, go to the plant's profile, tap the settings icon, and select 'Remove Plant'. You'll be asked to confirm before the plant is permanently deleted from your garden.",
    },
  ];

  const toggleQuestion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with subject and body
    const subject = encodeURIComponent(formData.subject || "Support Request");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:hello@tinygarden.app?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 100);
  };

  return (
    <div className="w-full min-h-screen px-10 md:px-60 pt-32 pb-20 bg-white flex-col justify-start items-start gap-10 inline-flex">
      <Link href="/">
        <Image
          src="/logo.png"
          alt="TinyGarden logo"
          width={150}
          height={50}
          priority
          className="animate-fade-in absolute top-10 rounded-lg cursor-pointer"
        />
      </Link>

      <div>
        <div className="self-stretch text-black tifo-milano text-[60px] md:text-[100px] font-bold font-['Zona Pro'] leading-none tracking-tight">
          support
        </div>
      </div>

      {/* FAQ Section */}
      <div className="w-full mt-10">
        <h2 className="text-black tifo-milano text-[40px] md:text-[60px] font-bold mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-300 last:border-none"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full py-4 text-left flex justify-between items-center group"
              >
                <span className="text-xl md:text-2xl text-black group-hover:text-gray-600 transition-colors pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`transform transition-transform duration-300 text-gray-500 flex-shrink-0 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                  size={24}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  activeIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-6 text-gray-700 text-base leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="w-full mt-16">
        <h2 className="text-black tifo-milano text-[40px] md:text-[60px] font-bold mb-8">
          Contact Us
        </h2>
        <p className="text-gray-700 text-base mb-8">
          Can't find what you're looking for? Send us a message and we'll get back to you as soon as possible.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-black text-sm font-semibold mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07F269] focus:border-transparent text-black"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-black text-sm font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07F269] focus:border-transparent text-black"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-black text-sm font-semibold mb-2"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07F269] focus:border-transparent text-black"
              placeholder="What can we help you with?"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-black text-sm font-semibold mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07F269] focus:border-transparent text-black resize-none"
              placeholder="Tell us more about your question or issue..."
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-[#07F269] text-black font-bold rounded-lg hover:bg-green-500 transition-colors duration-200"
          >
            Send Message
          </button>
        </form>
      </div>

      <div className="w-full flex flex-col items-center justify-center mt-16">
        <p className="text-gray-600">made with ❤️ in Ghana 🇬🇭</p>
      </div>
    </div>
  );
};

export default SupportPage;

