"use client"

import Image from "next/image";
import React from "react";

const PrivacyPolicy = () => {
    return (
        <div className="w-full min-h-screen px-10 md:px-60 pt-32 pb-20 bg-white flex-col justify-start items-start gap-10 inline-flex">
            <Image
                src="/logo.png"
                alt="TinyGarden logo"
                width={150}
                height={50}
                priority
                className="animate-fade-in absolute top-10 rounded-lg"
            />

            <div>
                <div className="self-stretch text-black tifo-milano text-[60px] md:text-[100px] font-bold font-['Zona Pro'] leading-none tracking-tight">
                    privacy
                </div>
                <div className="self-stretch text-black tifo-milano text-[60px] md:text-[100px] font-bold font-['Zona Pro'] leading-none tracking-tight -mt-4 md:-mt-10">
                    policy
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex -mt-5">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Introduction
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    TinyGarden (Deadalus Systems). ("we," "us," or "our") is committed to protecting user privacy on our anonymous social platform. This Privacy Policy explains how we collect, use, and safeguard information in connection with our services. By using TinyGarden, you consent to the practices described herein. This policy applies to all users of our platform and associated services.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Information Collection
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    We collect minimal information necessary to operate the platform:
                    <br /><br />
                    - <span className="font-bold">Account Information:</span> Unique anonymous identifiers (no real names, email addresses, or phone numbers required)
                    <br />
                    - <span className="font-bold">Device Information:</span> Technical data including IP addresses (stored in anonymized form), device type, and operating system
                    <br />
                    - <span className="font-bold">Usage Data:</span> Interaction patterns with the platform (posts viewed, communities joined) for service improvement
                    <br />
                    - <span className="font-bold">Content Data:</span> User-generated content stripped of metadata before storage
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Data Usage
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    Collected information is used solely for:
                    <br /><br />
                    - Maintaining platform functionality and security
                    <br />- Improving user experience through aggregated analytics
                    <br />- Enforcing community guidelines and legal compliance
                    <br />- Operating anonymous communication features
                    <br />- Developing new platform features while preserving anonymity
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Data Sharing
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    We do not share personally identifiable information as we do not collect it. Exceptions include:
                    <br /><br />
                    - <span className="font-bold">Legal Requirements:</span> Compliance with court orders or government requests
                    <br />
                    - <span className="font-bold">Service Providers:</span> Third-party processors bound by strict confidentiality agreements (e.g., cloud storage providers)
                    <br />
                    - <span className="font-bold">Anonymized Data:</span> Aggregated statistics shared with partners for research or marketing purposes
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Data Security
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    We implement industry-standard safeguards including:
                    <br /><br />
                    - End-to-end encryption for all communications
                    <br />- Regular security audits by third-party experts
                    <br />- Automatic metadata stripping from uploaded content
                    <br />- Physical and electronic access controls
                    <br />- 24/7 monitoring for suspicious activity
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    User Rights
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    You have the right to:
                    <br /><br />
                    - Request deletion of your account and associated data
                    <br />- Opt-out of non-essential data processing
                    <br />- Access and export your user-generated content
                    <br />- Lodge complaints with data protection authorities
                    <br />- Withdraw consent for cookie usage (where applicable)
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Cookies and Tracking
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    We use strictly necessary cookies for:
                    <br /><br />
                    - Session management
                    <br />- Security purposes
                    <br />- Performance analytics (anonymized)
                    <br /><br />
                    No tracking cookies or third-party advertising cookies are used. Users may disable cookies via browser settings, though this may affect platform functionality.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Third-Party Services
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    We may integrate third-party services for:
                    <br /><br />
                    - Content delivery networks
                    <br />- Security infrastructure
                    <br />- Analytics infrastructure
                    <br />- Payment processing (for premium features)
                    <br /><br />
                    These services operate under their own privacy policies, which we encourage you to review. We do not share user data with advertisers or marketers.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Children's Privacy
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    TinyGarden is not intended for users under 17 years of age. We do not knowingly collect information from minors. If we become aware of underage usage, we will take immediate steps to delete associated data and restrict access.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Policy Changes
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    We may update this Privacy Policy periodically. Significant changes will be communicated through in-app notifications and/or email (if provided voluntarily). Continued use of the platform after updates constitutes acceptance of revised terms. We recommend reviewing this policy regularly.
                </div>
            </div>

            <div className="self-stretch h-fit flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Contact Us
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    For privacy-related inquiries, contact: info@fren.ing

                </div>
            </div>

            <div className="w-full flex flex-col items-center justify-center">
                made with ❤️ in Ghana 🇬🇭
            </div>
        </div>
    );
};

export default PrivacyPolicy;