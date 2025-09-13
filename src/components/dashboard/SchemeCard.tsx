import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Calendar, MapPin, Wheat, IndianRupee, Building2 } from "lucide-react";
import { SchemeData } from "../../entities/Scheme";
import { formatCurrency, formatDate } from "../../utils";

interface SchemeCardProps {
    scheme: SchemeData;
    language: string;
    userCrops?: string[];
    userState?: string;
}

export default function SchemeCard({ scheme, language, userCrops = [], userState }: SchemeCardProps) {
    const navigate = useNavigate();

    const getLocalizedText = (field: keyof SchemeData) => {
        if (language === "english") return scheme[field] as string;
        const langField = `${field}_${language}` as keyof SchemeData;
        return (scheme[langField] as string) || (scheme[field] as string) || "";
    };

    const isRelevant = () => {
        let score = 0;
        if (userCrops.length > 0 && scheme.applicable_crops) {
            const matchingCrops = scheme.applicable_crops.filter(crop => userCrops.includes(crop));
            if (matchingCrops.length > 0) score += 2;
        }
        if (userState && scheme.applicable_states?.includes(userState)) {
            score += 2;
        }
        return score > 0;
    };

    const handleViewDetails = () => {
        navigate(`/scheme/${scheme.id}`);
    };

    const handleApply = () => {
        navigate(`/apply/${scheme.id}`);
    };

    return (
        <Card className={`hover:shadow-lg transition-shadow duration-300 ${isRelevant() ? 'ring-2 ring-green-200' : ''}`}>
            <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className="text-lg leading-tight mb-2">
                            {getLocalizedText('title')}
                        </CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                            <Badge variant={scheme.scheme_type === 'central' ? 'default' : 'secondary'}>
                                <Building2 className="w-3 h-3 mr-1" />
                                {scheme.scheme_type === 'central' ? 'Central' : 'State'}
                            </Badge>
                            {isRelevant() && (
                                <Badge variant="outline" className="text-green-700 border-green-300">
                                    Recommended
                                </Badge>
                            )}
                        </div>
                    </div>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">
                    {getLocalizedText('description')}
                </p>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="space-y-3">
                    {/* Scheme Details */}
                    <div className="space-y-2">
                        {scheme.applicable_crops && scheme.applicable_crops.length > 0 && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Wheat className="w-4 h-4" />
                                <span>
                                    {scheme.applicable_crops.slice(0, 3).join(', ')}
                                    {scheme.applicable_crops.length > 3 && ` +${scheme.applicable_crops.length - 3} more`}
                                </span>
                            </div>
                        )}
                        
                        {scheme.applicable_states && scheme.applicable_states.length > 0 && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <span>
                                    {scheme.applicable_states.slice(0, 2).join(', ')}
                                    {scheme.applicable_states.length > 2 && ` +${scheme.applicable_states.length - 2} more`}
                                </span>
                            </div>
                        )}

                        {scheme.subsidy_amount && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <IndianRupee className="w-4 h-4" />
                                <span className="font-medium text-green-600">
                                    Up to {formatCurrency(scheme.subsidy_amount)}
                                </span>
                            </div>
                        )}

                        {scheme.last_date && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Calendar className="w-4 h-4" />
                                <span>
                                    Apply by {formatDate(scheme.last_date)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleViewDetails}
                            className="flex-1"
                        >
                            View Details
                        </Button>
                        <Button
                            size="sm"
                            onClick={handleApply}
                            className="flex-1"
                        >
                            Apply Now
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}