import React from "react";
import { Card, CardContent } from "../ui/card";
import { UserData } from "../../entities/User";

const translations = {
    english: {
        welcome_back: "Welcome back",
        discover_schemes: "Discover government schemes tailored for your crops and region",
        profile_incomplete: "Complete your profile to get personalized scheme recommendations"
    },
    hindi: {
        welcome_back: "आपका स्वागत है",
        discover_schemes: "अपनी फसलों और क्षेत्र के लिए तैयार की गई सरकारी योजनाओं की खोज करें",
        profile_incomplete: "व्यक्तिगत योजना सुझावों के लिए अपनी प्रोफाइल पूरी करें"
    },
    telugu: {
        welcome_back: "మళ్ళీ స్వాగతం",
        discover_schemes: "మీ పంటలు మరియు ప్రాంతానికి అనుకూలమైన ప్రభుత్వ పథకాలను కనుగొనండి",
        profile_incomplete: "వ్యక్తిగత పథక సిఫార్సుల కోసం మీ ప్రొఫైల్‌ను పూర్తి చేయండి"
    }
};

interface WelcomeCardProps {
    user: UserData | null;
    language: string;
}

export default function WelcomeCard({ user, language }: WelcomeCardProps) {
    const t = (translations as any)[language];

    return (
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">
                            {t.welcome_back}{user?.full_name ? `, ${user.full_name}` : ''}!
                        </h2>
                        <p className="text-green-100">
                            {user?.profile_completed ? t.discover_schemes : t.profile_incomplete}
                        </p>
                    </div>
                    <div className="text-6xl opacity-20">
                        🌾
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}