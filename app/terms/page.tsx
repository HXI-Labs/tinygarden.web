"use client"

import Image from "next/image";
import React from "react";

const Terms = () => {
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
                    terms of
                </div>
                <div className="self-stretch text-black tifo-milano text-[60px] md:text-[100px] font-bold font-['Zona Pro'] leading-none tracking-tight -mt-4 md:-mt-10">
                    service
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex -mt-5">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Introduction
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    Welcome to TinyGarden ("TinyGarden," "we," "us," or "our"). These Terms of Service ("Terms") constitute a legally binding agreement between you and Deadalus Systems(Parent Company). Governing your access to and use of our anonymous social networking platform. By accessing or using our services, you affirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you must immediately cease all use of our platform. These Terms apply to all users, including without limitation those who browse content, post material, or participate in communities.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Description of Services
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    TinyGarden provides an anonymous social networking platform that enables users to communicate and share content without revealing their personal identity. Our services include but are not limited to: anonymous posting capabilities across multiple media formats (text, images, videos), interest-based community participation, direct anonymous messaging features, community moderation tools for appointed administrators, and optional premium features that may be offered for purchase. All services are provided on an "as-available" basis, and we reserve the right to modify or discontinue any features at our sole discretion.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Account Registration and Security
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    While TinyGarden does not require personal information for basic account creation, users must establish a unique anonymous identifier to access platform features. You agree to maintain the confidentiality of any authentication methods used (including but not limited to biometric verification or PIN codes) and accept full responsibility for all activities occurring under your account. Users may maintain multiple accounts provided each account remains compliant with these Terms. We reserve the right to suspend accounts that appear to be linked to malicious activity or violate our anonymity protocols.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    User Conduct and Responsibilities
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    Users are prohibited from engaging in any activity that compromises the anonymity of themselves or others. This includes but is not limited to: sharing personally identifiable information (doxxing), attempting to reverse-engineer platform security measures, or using third-party tools to deanonymize users. Content must not contain hate speech, harassment, threats, or any material that violates applicable laws. Users may not engage in spamming, phishing, or distributing malware through our platform. All interactions must adhere to community guidelines, which are incorporated into these Terms by reference.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Platform Rights and Content Moderation
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    TinyGarden maintains automated systems to detect and address content violations, including but not limited to machine learning models and keyword filters. We reserve the right to remove any content that violates these Terms without prior notice, and to take appropriate action against accounts engaging in prohibited activities. This may include temporary suspensions, permanent bans, or legal action for severe violations. While we strive to maintain a safe environment, users acknowledge that TinyGarden cannot guarantee the complete prevention of objectionable content and disclaims any obligation to monitor all user activity.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Intellectual Property
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    All user-generated content remains the intellectual property of the creator, however by posting content on TinyGarden, you grant us a perpetual, irrevocable, worldwide license to use, reproduce, modify, adapt, publish, translate, and distribute such content in connection with our services. This license survives termination of your account. You represent and warrant that you own or have obtained all rights necessary to post content on our platform. TinyGarden's trademarks, logos, and proprietary technology are protected by intellectual property laws and may not be used without express written permission.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Termination and Account Closure
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    Users may terminate their accounts at any time through the platform's settings interface. Upon termination, all user-generated content will be anonymized and disassociated from your account. TinyGarden reserves the right to immediately suspend or terminate accounts without warning for violations of these Terms, including but not limited to repeated policy infractions, security concerns, or legal obligations. Termination does not relieve you of obligations incurred prior to account closure, including payment obligations for premium features.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Dispute Resolution and Governing Law
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    Any disputes arising under these Terms shall be resolved through binding arbitration in accordance with the American Arbitration Association's rules. Arbitration will be conducted in Accra, Ghana, and judgment on the award may be entered in any court having jurisdiction. Users agree to waive any right to participate in class actions or class arbitrations. These Terms shall be governed by and construed in accordance with the laws of Delaware, without regard to conflict of law principles.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Limitation of Liability
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    To the maximum extent permitted by law, TinyGarden shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill. Our total aggregate liability for any claims arising from these Terms shall not exceed GHS100 USD. This limitation applies regardless of the legal theory asserted, whether in contract, tort, or otherwise, even if advised of the possibility of such damages.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Modifications to Terms
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    TinyGarden reserves the right to update these Terms at any time. Material changes will be communicated through in-app notifications and/or email to the address associated with your account, if any. Your continued use of the platform following such notice constitutes acceptance of the revised Terms. We encourage users to regularly review this page for updates. If you do not agree to modified Terms, you must cease using our services immediately.
                </div>
            </div>

            <div className="mb-10 self-stretch h-fit flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Contact Information
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    For questions regarding these Terms or our services, please contact us at info@fren,ing. Abuse reports should be directed to abuse@frenfren.app. All communications must be in English and include sufficient detail to address your inquiry.
                </div>
            </div>

            <div className="w-full flex flex-col items-center justify-center">
                made with ❤️ in Ghana 🇬🇭
            </div>
        </div>
    );
};

export default Terms;