import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "../utils";
import { User } from "../entities/User";
import {
    Home,
    FileText,
    Bell,
    User as UserIcon,
    HelpCircle,
    Globe,
    Menu,
    X
} from "lucide-react";
import { Button } from "./ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "./ui/sheet";

const translations = {
    english: {
        home: "Home",
        applications: "Applications",
        notifications: "Notifications",
        profile: "Profile",
        help: "Help",
        language: "Language",
        farmer_schemes: "Farmer Schemes"
    },
    hindi: {
        home: "होम",
        applications: "आवेदन",
        notifications: "सूचनाएं",
        profile: "प्रोफाइल",
        help: "सहायता",
        language: "भाषा",
        farmer_schemes: "किसान योजनाएं"
    },
    telugu: {
        home: "హోమ్",
        applications: "దరఖాస్తులు",
        notifications: "నోటిఫికేషన్లు",
        profile: "ప్రొఫైల్",
        help: "సహాయం",
        language: "भाষा",
        farmer_schemes: "రైతు పథకాలు"
    }
};

const navigationItems = [
    {
        name: "home",
        url: createPageUrl("Dashboard"),
        icon: Home,
    },
    {
        name: "applications",
        url: createPageUrl("ApplicationStatus"),
        icon: FileText,
    },
    {
        name: "notifications",
        url: createPageUrl("Notifications"),
        icon: Bell,
    },
    {
        name: "profile",
        url: createPageUrl("Profile"),
        icon: UserIcon,
    },
    {
        name: "help",
        url: createPageUrl("Help"),
        icon: HelpCircle,
    }
];

export default function Layout({ children, currentPageName }: { children: React.ReactNode, currentPageName: string }) {
    const location = useLocation();
    const [user, setUser] = useState<any>(null);
    const [language, setLanguage] = useState("english");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const userData = await User.me();
            setUser(userData);
            if (userData.language_preference) {
                setLanguage(userData.language_preference);
            }
        } catch (error) {
            console.log("User not authenticated");
        }
    };

    const handleLanguageChange = async (newLanguage: string) => {
        setLanguage(newLanguage);
        if (user) {
            try {
                await User.updateMyUserData({ language_preference: newLanguage });
            } catch (error) {
                console.error("Error updating language preference:", error);
            }
        }
    };

    const t = (translations as any)[language] || translations.english;

    // Hide layout for profile setup page
    if (currentPageName === "ProfileSetup") {
        return (
            <div className="min-h-screen relative">
                <div className="absolute inset-0 -z-10">
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: "url('https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg')" }}
                    ></div>
                    <div className="absolute inset-0 bg-white/60"></div>
                </div>
                {children}
            </div>
        );
    }

    return (
        <div className="min-h-screen relative">
            <div className="absolute inset-0 -z-10">
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg')" }}
                ></div>
                <div className="absolute inset-0 bg-white/60"></div>
            </div>

            {/* Mobile Header */}
            <header className="bg-white shadow-sm border-b border-green-100 md:hidden">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">🌾</span>
                        </div>
                        <h1 className="text-lg font-semibold text-green-800">{t.farmer_schemes}</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <Select value={language} onValueChange={handleLanguageChange}>
                            <SelectTrigger className="w-24 h-8">
                                <Globe className="w-4 h-4" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="english">English</SelectItem>
                                <SelectItem value="hindi">हिंदी</SelectItem>
                                <SelectItem value="telugu">తెలుగు</SelectItem>
                            </SelectContent>
                        </Select>
                        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Menu className="w-5 h-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-72">
                                <SheetHeader>
                                    <SheetTitle className="text-left">Menu</SheetTitle>
                                </SheetHeader>
                                <nav className="mt-6 space-y-2">
                                    {navigationItems.map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.url}
                                            onClick={() => setIsMenuOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                                                location.pathname === item.url
                                                    ? "bg-green-100 text-green-700"
                                                    : "text-gray-700 hover:bg-gray-100"
                                            }`}
                                        >
                                            <item.icon className="w-5 h-5" />
                                            <span className="font-medium">{t[item.name]}</span>
                                        </Link>
                                    ))}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </header>

            {/* Desktop Header */}
            <header className="hidden md:block bg-white shadow-sm border-b border-green-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">🌾</span>
                            </div>
                            <h1 className="text-xl font-bold text-green-800">{t.farmer_schemes}</h1>
                        </div>
                        <nav className="flex items-center gap-6">
                            {navigationItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.url}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                                        location.pathname === item.url
                                            ? "bg-green-100 text-green-700"
                                            : "text-gray-700 hover:bg-gray-100"
                                    }`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    <span className="font-medium">{t[item.name]}</span>
                                </Link>
                            ))}
                            <Select value={language} onValueChange={handleLanguageChange}>
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="english">English</SelectItem>
                                    <SelectItem value="hindi">हिंदी</SelectItem>
                                    <SelectItem value="telugu">తెలుగు</SelectItem>
                                </SelectContent>
                            </Select>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 pb-20 md:pb-8">
                {children}
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-100 md:hidden">
                <div className="flex items-center justify-around py-2">
                    {navigationItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.url}
                            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                                location.pathname === item.url
                                    ? "text-green-600"
                                    : "text-gray-500"
                            }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="text-xs font-medium">{t[item.name]}</span>
                        </Link>
                    ))}
                </div>
            </nav>
        </div>
    );
}