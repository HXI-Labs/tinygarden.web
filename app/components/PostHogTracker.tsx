"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import posthog from "posthog-js";

export default function PostHogTracker() {
    const searchParams = useSearchParams();
    const ref = searchParams.get("ref");

    useEffect(() => {
        // Ensure this only runs in the browser
        if (typeof window !== "undefined") {
            posthog.init("phc_ySKLpeZw0pyBxztHwACR6jZAbbWJGm2CMipfqANzLqa", {
                api_host: "https://us.i.posthog.com",
            });

            if (ref) {
                posthog.capture("Referral", { ref });
            }
        }
    }, [ref]);

    return null;
}
