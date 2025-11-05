"use client"

import Image from "next/image";
import React from "react";

const RewardTerms = () => {
    return (
        <div className="w-full min-h-screen px-10 md:px-60 pt-32 pb-20 bg-white flex-col justify-start items-start gap-10 inline-flex">
            <Image
                src="/icon.png"
                alt="Fren Fren logo"
                width={50}
                height={50}
                priority
                className="animate-fade-in absolute top-10 rounded-lg"
            />

            <div>
                <div className="self-stretch text-black sugar text-[60px] md:text-[100px] font-bold font-['Zona Pro'] leading-none tracking-tight">
                    reward
                </div>
                <div className="self-stretch text-black sugar text-[60px] md:text-[100px] font-bold font-['Zona Pro'] leading-none tracking-tight -mt-4 md:-mt-10">
                    program
                </div>
                <div className="self-stretch text-red-600 sugar text-[40px] md:text-[60px] font-bold font-['Zona Pro'] leading-none tracking-tight">
                    [PAUSED]
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex -mt-5">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Program Status
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    The Fren Fren Reward Program is currently <span className="font-bold text-red-600">PAUSED</span>. We are temporarily suspending all point accumulation and reward distributions while we review and improve the program structure. We appreciate your understanding and will announce when the program resumes. For updates, please check back regularly or contact us at info@fren.ing.
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Previous Program Details
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal opacity-75">
                    The following information reflects how the program operated before being paused:
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Point Accumulation
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    Karma points are earned through:
                    <br /><br />
                    1. Original Content Creation: 2 points per post that complies with community guidelines
                    <br />- 10 points if boosted
                    <br /><br />
                    2. Engagement:
                    <br />- 1 points per like received
                    <br />- 2 points per comment received
                    <br />- 1 points per share of your content
                    <br /><br />
                    3. Community Boosting: 10 points per post boost
                    <br /><br />
                    4. Referrals: 50 points per referred user who remains active for 7 days
                    <br /><br />
                    5. Engagement on Others' Content: 1 point per like/comment on community posts
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Prohibited Activities
                </div>
                <div className="self-stretch">
                    <span className="font-bold">The following will result in immediate disqualification:</span>
                    <br /><br />
                    - Artificial engagement schemes (including bot usage)
                    <br />- Multiple account creation to manipulate points
                    <br />- Self-engagement on posts/comments
                    <br />- Spam content creation
                    <br />- Coordinated point farming activities
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Reward Structure
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    - Weekly top 3 users receive GHS 100, GHS 50, GHS 25 respectively
                    <br />- Points reset every Sunday at 12:00 GMT
                    <br />- Minimum 100 points required for eligibility
                    <br />- Rewards distributed via MoMo wallet within 24 hours
                    <br />- Accounts must be at least 7 days old to qualify
                </div>
            </div>

            <div className="self-stretch h-auto flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Additional Terms
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    - Points cannot be transferred or exchanged
                    <br />- Taxes on rewards are winner's responsibility
                    <br />- We may request identity verification for payouts
                    <br />- Employees/family members of Fren Fren are ineligible
                    <br />- Program void where prohibited by law
                </div>
            </div>

            <div className="self-stretch h-[74px] flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch text-black text-[22px] font-bold font-['Zona Pro'] leading-relaxed tracking-tight">
                    Contact
                </div>
                <div className="self-stretch text-black text-base font-normal font-['Zona Pro'] leading-normal">
                    For inquiries, contact: info@fren.ing
                </div>
            </div>
        </div>
    );
};

export default RewardTerms;