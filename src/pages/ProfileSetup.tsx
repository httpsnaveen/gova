import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { User, UserData } from "../entities/User";
import { createPageUrl } from "../utils";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { UserIcon, MapPin, Banknote } from "lucide-react";
import { Badge } from "../components/ui/badge";

const commonCrops = {
    english: ["Rice", "Wheat", "Cotton", "Sugarcane", "Maize", "Groundnut", "Soybean", "Tomato", "Onion", "Potato"],
    hindi: ["चावल", "गेहूं", "कपास", "गन्ना", "मक्का", "मूंगफली", "सोयाबीन", "टमाटर", "प्याज", "आलू"],
    telugu: ["వరి", "గోధుమ", "పత్తి", "చెరకు", "మొక్కజొన్న", "వేరుశనగ", "సోయాబీన్", "టొమాటో", "ఉల్లిపాయ", "బంగాళాదుంప"]
};

const indianStates = [
    "Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu", "Kerala",
    "Maharashtra", "Gujarat", "Rajasthan", "Madhya Pradesh", "Uttar Pradesh",
    "Bihar", "West Bengal", "Odisha", "Jharkhand", "Chhattisgarh",
    "Punjab", "Haryana", "Himachal Pradesh", "Uttarakhand", "Assam"
];

const translations = {
    english: {
        profile_setup: "Complete Your Profile",
        subtitle: "Help us serve you better with your farming details",
        full_name: "Full Name",
        village: "Village",
        district: "District", 
        state: "State",
        crops: "Crops You Grow",
        land_size: "Land Size (Acres)",
        bank_account: "Bank Account Number",
        ifsc_code: "IFSC Code",
        aadhaar: "Aadhaar Number",
        complete_profile: "Complete Profile",
        select_crops: "Select crops you grow",
        remove: "Remove"
    },
    hindi: {
        profile_setup: "अपनी प्रोफाइल पूरी करें",
        subtitle: "अपनी खेती की जानकारी के साथ हमारी बेहतर सेवा का लाभ उठाएं",
        full_name: "पूरा नाम",
        village: "गांव",
        district: "जिला",
        state: "राज्य", 
        crops: "आपकी फसलें",
        land_size: "भूमि का आकार (एकड़)",
        bank_account: "बैंक खाता संख्या",
        ifsc_code: "IFSC कोड",
        aadhaar: "आधार संख्या",
        complete_profile: "प्रोफाइल पूरी करें",
        select_crops: "अपनी फसलें चुनें",
        remove: "हटाएं"
    },
    telugu: {
        profile_setup: "మీ ప్రొఫైల్‌ను పూర్తి చేయండి",
        subtitle: "మీ వ్యవసాయ వివరాలతో మేము మీకు మెరుగైన సేవను అందించడంలో సహాయపడండి",
        full_name: "పూర్తి పేరు",
        village: "గ్రామం",
        district: "జిల్లా",
        state: "రాష్ట్రం",
        crops: "మీరు పండించే పంటలు",
        land_size: "భూమి పరిమాణం (ఎకరాలు)",
        bank_account: "బ్యాంక్ ఖాతా సంఖ్య",
        ifsc_code: "IFSC కోడ్",
        aadhaar: "ఆధార్ సంఖ్య",
        complete_profile: "ప్రొఫైల్ పూర్తి చేయండి",
        select_crops: "మీ పంటలను ఎంచుకోండి",
        remove: "తొలగించు"
    }
};

export default function ProfileSetup() {
    const navigate = useNavigate();
    const [language, setLanguage] = useState("english");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        full_name: "",
        village: "",
        district: "",
        state: "",
        land_size: "",
        bank_account: "",
        ifsc_code: "",
        aadhaar_number: ""
    });

    const loadUser = useCallback(async () => {
        try {
            const user = await User.me();
            if (user.language_preference) {
                setLanguage(user.language_preference);
            }
            if (user.profile_completed) {
                navigate(createPageUrl("Dashboard"));
            }
            // Pre-fill existing data
            setFormData({
                full_name: user.full_name || "",
                village: user.village || "",
                district: user.district || "",
                state: user.state || "",
                land_size: user.land_size?.toString() || "",
                bank_account: user.bank_account || "",
                ifsc_code: user.ifsc_code || "",
                aadhaar_number: user.aadhaar_number || ""
            });
            setSelectedCrops(user.crops || []);
        } catch (error) {
            // User not authenticated, they need to login first
            await User.login();
        }
    }, [navigate]);

    useEffect(() => {
        loadUser();
    }, [loadUser]);

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const addCrop = (crop: string) => {
        if (!selectedCrops.includes(crop)) {
            setSelectedCrops(prev => [...prev, crop]);
        }
    };

    const removeCrop = (crop: string) => {
        setSelectedCrops(prev => prev.filter(c => c !== crop));
    };

    const handleSubmit = async () => {
        if (!formData.full_name || !formData.village || !formData.district || !formData.state) {
            alert("Please fill in all required fields");
            return;
        }

        setIsLoading(true);
        try {
            await User.updateMyUserData({
                ...formData,
                crops: selectedCrops,
                land_size: parseFloat(formData.land_size) || 0,
                profile_completed: true
            });
            navigate(createPageUrl("Dashboard"));
        } catch (error) {
            console.error("Profile setup error:", error);
            alert("Error saving profile. Please try again.");
        }
        setIsLoading(false);
    };

    const t = (translations as any)[language];
    const cropsList = (commonCrops as any)[language];

    return (
        <div className="min-h-screen relative p-4">
            <div className="absolute inset-0 -z-10">
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg')" }}
                ></div>
                <div className="absolute inset-0 bg-white/70"></div>
            </div>

            <div className="max-w-2xl mx-auto">
                <Card className="mt-8">
                    <CardHeader className="text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <UserIcon className="w-8 h-8 text-green-600" />
                        </div>
                        <CardTitle className="text-2xl">{t.profile_setup}</CardTitle>
                        <p className="text-gray-600">{t.subtitle}</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Personal Information */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                                <UserIcon className="w-5 h-5 text-green-600" />
                                <h3 className="font-semibold text-gray-800">Personal Information</h3>
                            </div>
                            
                            <div>
                                <Label htmlFor="full_name">{t.full_name} *</Label>
                                <Input
                                    id="full_name"
                                    value={formData.full_name}
                                    onChange={(e) => handleInputChange("full_name", e.target.value)}
                                    className="h-12"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="village">{t.village} *</Label>
                                    <Input
                                        id="village"
                                        value={formData.village}
                                        onChange={(e) => handleInputChange("village", e.target.value)}
                                        className="h-12"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="district">{t.district} *</Label>
                                    <Input
                                        id="district"
                                        value={formData.district}
                                        onChange={(e) => handleInputChange("district", e.target.value)}
                                        className="h-12"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="state">{t.state} *</Label>
                                <select
                                    id="state"
                                    value={formData.state}
                                    onChange={(e) => handleInputChange("state", e.target.value)}
                                    className="w-full h-12 px-3 border border-gray-300 rounded-md"
                                >
                                    <option value="">Select State</option>
                                    {indianStates.map(state => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Farming Information */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin className="w-5 h-5 text-green-600" />
                                <h3 className="font-semibold text-gray-800">Farming Information</h3>
                            </div>

                            <div>
                                <Label>{t.crops}</Label>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {selectedCrops.map(crop => (
                                        <Badge
                                            key={crop}
                                            variant="secondary"
                                            className="bg-green-100 text-green-800 cursor-pointer"
                                            onClick={() => removeCrop(crop)}
                                        >
                                            {crop} ×
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {cropsList.map((crop: string) => (
                                        <Button
                                            key={crop}
                                            variant="outline"
                                            size="sm"
                                            onClick={() => addCrop(crop)}
                                            disabled={selectedCrops.includes(crop)}
                                            className="text-xs"
                                        >
                                            {crop}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="land_size">{t.land_size}</Label>
                                <Input
                                    id="land_size"
                                    type="number"
                                    step="0.1"
                                    value={formData.land_size}
                                    onChange={(e) => handleInputChange("land_size", e.target.value)}
                                    className="h-12"
                                />
                            </div>
                        </div>

                        {/* Bank Details */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                                <Banknote className="w-5 h-5 text-green-600" />
                                <h3 className="font-semibold text-gray-800">Bank Details</h3>
                            </div>

                            <div>
                                <Label htmlFor="bank_account">{t.bank_account}</Label>
                                <Input
                                    id="bank_account"
                                    value={formData.bank_account}
                                    onChange={(e) => handleInputChange("bank_account", e.target.value)}
                                    className="h-12"
                                />
                            </div>

                            <div>
                                <Label htmlFor="ifsc_code">{t.ifsc_code}</Label>
                                <Input
                                    id="ifsc_code"
                                    value={formData.ifsc_code}
                                    onChange={(e) => handleInputChange("ifsc_code", e.target.value)}
                                    className="h-12"
                                />
                            </div>

                            <div>
                                <Label htmlFor="aadhaar">{t.aadhaar}</Label>
                                <Input
                                    id="aadhaar"
                                    value={formData.aadhaar_number}
                                    onChange={(e) => handleInputChange("aadhaar_number", e.target.value)}
                                    className="h-12"
                                    maxLength={12}
                                />
                            </div>
                        </div>

                        <Button
                            onClick={handleSubmit}
                            disabled={isLoading}
                            className="w-full h-12 bg-green-600 hover:bg-green-700 text-lg"
                        >
                            {isLoading ? "Saving..." : t.complete_profile}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}