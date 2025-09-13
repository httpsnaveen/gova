import React from "react";
import { Card, CardContent } from "../ui/card";
import { FileText, Building, Calendar, Banknote } from "lucide-react";
import { SchemeData } from "../../entities/Scheme";

const translations = {
    english: {
        available_schemes: "Available Schemes",
        central_schemes: "Central Schemes", 
        state_schemes: "State Schemes",
        ending_soon: "Ending Soon"
    },
    hindi: {
        available_schemes: "उपलब्ध योजनाएं",
        central_schemes: "केंद्रीय योजनाएं",
        state_schemes: "राज्य योजनाएं", 
        ending_soon: "जल्दी समाप्त होने वाली"
    },
    telugu: {
        available_schemes: "అందుబాటులో ఉన్న పథకాలు",
        central_schemes: "కేంద్ర పథకాలు",
        state_schemes: "రాష్ట్ర పథకాలు",
        ending_soon: "త్వరలో ముగిసేవి"
    }
};

interface QuickStatsProps {
    schemes: SchemeData[];
    language: string;
}

export default function QuickStats({ schemes, language }: QuickStatsProps) {
    const t = (translations as any)[language];
    
    const activeSchemes = schemes.filter(s => s.is_active);
    const centralSchemes = activeSchemes.filter(s => s.scheme_type === "central");
    const stateSchemes = activeSchemes.filter(s => s.scheme_type === "state");
    
    // Schemes ending in next 30 days
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    
    const endingSoon = activeSchemes.filter(s => {
        if (!s.last_date) return false;
        const lastDate = new Date(s.last_date);
        return lastDate <= thirtyDaysFromNow && lastDate >= new Date();
    });

    const stats = [
        {
            title: t.available_schemes,
            value: activeSchemes.length,
            icon: FileText,
            color: "bg-blue-500"
        },
        {
            title: t.central_schemes,
            value: centralSchemes.length,
            icon: Building,
            color: "bg-purple-500"
        },
        {
            title: t.state_schemes,
            value: stateSchemes.length,
            icon: Banknote,
            color: "bg-green-500"
        },
        {
            title: t.ending_soon,
            value: endingSoon.length,
            icon: Calendar,
            color: "bg-orange-500"
        }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <Card key={index} className="relative overflow-hidden">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center bg-opacity-10`}>
                                <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}