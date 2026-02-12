"use client";

import { useState, useCallback } from "react";
import { LayoutGroup } from "framer-motion";
import { IntroAnimation } from "@/components/bnsc/intro-animation";
import { Navigation } from "@/components/bnsc/navigation";
import { Hero } from "@/components/bnsc/hero";
import { Tutorial } from "@/components/bnsc/tutorial";
import { Features } from "@/components/bnsc/features";
import { SocialProof } from "@/components/bnsc/social-proof";
import { Pricing } from "@/components/bnsc/pricing";
import { FAQ } from "@/components/bnsc/faq";
import { Footer } from "@/components/bnsc/footer";

export default function Home() {
    const [introComplete, setIntroComplete] = useState(false);

    const handleIntroComplete = useCallback(() => {
        setIntroComplete(true);
    }, []);

    return (
        <LayoutGroup>
            <main className="min-h-screen relative w-full p-0 m-0">
                <IntroAnimation onComplete={handleIntroComplete} />
                <Navigation showContent={introComplete} />
                <Hero showContent={introComplete} />
                <Tutorial />
                <Features />
                <SocialProof />
                <Pricing />
                <FAQ />
                <Footer />
            </main>
        </LayoutGroup>
    );
}
