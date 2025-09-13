import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { User, UserData } from "../entities/User";
import { Scheme, SchemeData } from "../entities/Scheme";
import { createPageUrl } from "../utils";
import { Search, Filter, Calendar, MapPin, Wheat, IndianRupee } from "lucide-react";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../components/ui/select";
import SchemeCard from "../components/dashboard/SchemeCard";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import QuickStats from "../components/dashboard/QuickStats";

const translations = {
    english: {
        welcome_back: "Welcome back",
        search_schemes: "Search government schemes...",
        all_schemes: "All Schemes",
        central: "Central",
        state: "State", 
        filter_by_crop: "Filter by Crop",
        all_crops: "All Crops",
        no_schemes: "No schemes found matching your criteria",
        browse_all: "Browse all available schemes"
    },
    hindi: {
        welcome_back: "आपका स्वागत है",
        search_schemes: "सरकारी योजनाएं खोजें...",
        all_schemes: "सभी योजनाएं",
        central: "केंद्रीय",
        state: "राज्य",
        filter_by_crop: "फसल के अनुसार फिल्टर करें",
        all_crops: "सभी फसलें",
        no_schemes: "आपके मापदंडों से मेल खाती कोई योजना नहीं मिली",
        browse_all: "सभी उपलब्ध योजनाओं को देखें"
    },
    telugu: {
        welcome_back: "మళ్ళీ స్వాగతం",
        search_schemes: "ప్రభుత్వ పథకాలను వెతకండి...",
        all_schemes: "అన్ని పథకాలు",
        central: "కేంద్ర",
        state: "రాష్ట్ర",
        filter_by_crop: "పంట ప్రకారం ఫిల్టర్ చేయండి",
        all_crops: "అన్ని పంటలు",
        no_schemes: "మీ ప్రమాణాలకు సరిపోలే పథకాలు లేవు",
        browse_all: "అందుబాటులో ఉన్న అన్ని పథకాలను చూడండి"
    }
};

export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState<UserData | null>(null);
    const [schemes, setSchemes] = useState<SchemeData[]>([]);
    const [filteredSchemes, setFilteredSchemes] = useState<SchemeData[]>([]);
    const [language, setLanguage] = useState("english");
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [cropFilter, setCropFilter] = useState("all");
    const [isLoading, setIsLoading] = useState(true);

    const loadData = useCallback(async () => {
        setIsLoading(true);
        try {
            const userData = await User.me();
            setUser(userData);
            setLanguage(userData.language_preference || "english");

            if (!userData.profile_completed) {
                navigate(createPageUrl("ProfileSetup"));
                return;
            }

            const schemesData = await Scheme.list("-created_date", 50);
            setSchemes(schemesData);
        } catch (error) {
            console.error("Error loading data:", error);
            // User not authenticated, they need to login first
            await User.login();
        }
        setIsLoading(false);
    }, [navigate]);

    const filterSchemes = useCallback(() => {
        let filtered = schemes.filter(scheme => scheme.is_active);

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(scheme => {
                const title = getLocalizedText(scheme, 'title');
                const description = getLocalizedText(scheme, 'description');
                return title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       description.toLowerCase().includes(searchTerm.toLowerCase());
            });
        }

        // Type filter
        if (typeFilter !== "all") {
            filtered = filtered.filter(scheme => scheme.scheme_type === typeFilter);
        }

        // Crop filter
        if (cropFilter !== "all" && user?.crops) {
            filtered = filtered.filter(scheme => {
                return scheme.applicable_crops?.some(crop => 
                    user.crops!.includes(crop) && crop === cropFilter
                ) || scheme.applicable_crops?.length === 0;
            });
        }

        // Prioritize schemes applicable to user's crops and state
        if (user?.crops || user?.state) {
            filtered.sort((a, b) => {
                let aScore = 0;
                let bScore = 0;

                // Score based on crop match
                if (user.crops && a.applicable_crops) {
                    aScore += a.applicable_crops.filter(crop => user.crops!.includes(crop)).length;
                }
                if (user.crops && b.applicable_crops) {
                    bScore += b.applicable_crops.filter(crop => user.crops!.includes(crop)).length;
                }

                // Score based on state applicability
                if (user.state && a.applicable_states?.includes(user.state)) aScore += 2;
                if (user.state && b.applicable_states?.includes(user.state)) bScore += 2;

                return bScore - aScore;
            });
        }

        setFilteredSchemes(filtered);
    }, [schemes, searchTerm, typeFilter, cropFilter, user, language]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    useEffect(() => {
        filterSchemes();
    }, [filterSchemes]);

    const getLocalizedText = (scheme: SchemeData, field: keyof SchemeData) => {
        if (language === "english") return scheme[field] as string;
        const langField = `${field}_${language}` as keyof SchemeData;
        return (scheme[langField] as string) || (scheme[field] as string) || "";
    };

    const getUserCrops = () => {
        return user?.crops || [];
    };

    const t = (translations as any)[language];

    if (isLoading) {
        return (
            <div className="p-4 space-y-6">
                <div className="animate-pulse">
                    <div className="h-32 bg-gray-200 rounded-lg mb-6"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 max-w-7xl mx-auto space-y-6">
            <WelcomeCard user={user} language={language} />
            
            <QuickStats schemes={schemes} language={language} />

            {/* Search and Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                placeholder={t.search_schemes}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 h-12"
                            />
                        </div>
                        
                        <div className="flex flex-wrap gap-4">
                            <Select value={typeFilter} onValueChange={setTypeFilter}>
                                <SelectTrigger className="w-40">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">{t.all_schemes}</SelectItem>
                                    <SelectItem value="central">{t.central}</SelectItem>
                                    <SelectItem value="state">{t.state}</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select value={cropFilter} onValueChange={setCropFilter}>
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder={t.filter_by_crop} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">{t.all_crops}</SelectItem>
                                    {getUserCrops().map(crop => (
                                        <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Schemes Grid */}
            {filteredSchemes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSchemes.map(scheme => (
                        <SchemeCard
                            key={scheme.id}
                            scheme={scheme}
                            language={language}
                            userCrops={getUserCrops()}
                            userState={user?.state}
                        />
                    ))}
                </div>
            ) : (
                <Card className="text-center p-8">
                    <CardContent>
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Wheat className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">{t.no_schemes}</h3>
                        <p className="text-gray-500 mb-4">{t.browse_all}</p>
                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearchTerm("");
                                setTypeFilter("all");
                                setCropFilter("all");
                            }}
                        >
                            Clear Filters
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}