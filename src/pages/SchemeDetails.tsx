import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { 
    ArrowLeft, 
    Calendar, 
    MapPin, 
    Wheat, 
    IndianRupee, 
    Building2, 
    FileText, 
    Users,
    Clock
} from "lucide-react";
import { Scheme, SchemeData } from "../entities/Scheme";
import { formatCurrency, formatDate } from "../utils";

export default function SchemeDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [scheme, setScheme] = useState<SchemeData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadScheme();
    }, [id]);

    const loadScheme = async () => {
        if (!id) return;
        
        setIsLoading(true);
        try {
            const schemeData = await Scheme.getById(id);
            setScheme(schemeData);
        } catch (error) {
            console.error("Error loading scheme:", error);
        }
        setIsLoading(false);
    };

    const handleApply = () => {
        if (scheme) {
            navigate(`/apply/${scheme.id}`);
        }
    };

    if (isLoading) {
        return (
            <div className="p-4 space-y-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded mb-4"></div>
                    <div className="h-64 bg-gray-200 rounded-lg"></div>
                </div>
            </div>
        );
    }

    if (!scheme) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <Card>
                    <CardContent className="text-center py-12">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Scheme Not Found</h3>
                        <p className="text-gray-500 mb-4">The scheme you're looking for doesn't exist or has been removed.</p>
                        <Button onClick={() => navigate('/dashboard')}>
                            Back to Dashboard
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const isDeadlineApproaching = () => {
        if (!scheme.last_date) return false;
        const deadline = new Date(scheme.last_date);
        const today = new Date();
        const daysLeft = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return daysLeft <= 7 && daysLeft > 0;
    };

    const getDaysLeft = () => {
        if (!scheme.last_date) return null;
        const deadline = new Date(scheme.last_date);
        const today = new Date();
        const daysLeft = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return daysLeft > 0 ? daysLeft : 0;
    };

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="w-4 h-4" />
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">Scheme Details</h1>
            </div>

            {/* Scheme Overview */}
            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <CardTitle className="text-2xl mb-3">{scheme.title}</CardTitle>
                            <div className="flex items-center gap-3 mb-4">
                                <Badge variant={scheme.scheme_type === 'central' ? 'default' : 'secondary'}>
                                    <Building2 className="w-3 h-3 mr-1" />
                                    {scheme.scheme_type === 'central' ? 'Central Government' : 'State Government'}
                                </Badge>
                                {scheme.is_active && (
                                    <Badge className="bg-green-100 text-green-800">
                                        Active
                                    </Badge>
                                )}
                                {isDeadlineApproaching() && (
                                    <Badge className="bg-red-100 text-red-800">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {getDaysLeft()} days left
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        {scheme.description}
                    </p>
                </CardHeader>
            </Card>

            {/* Key Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Scheme Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {scheme.subsidy_amount && (
                            <div className="flex items-center gap-3">
                                <IndianRupee className="w-5 h-5 text-green-600" />
                                <div>
                                    <p className="text-sm text-gray-600">Maximum Benefit</p>
                                    <p className="font-semibold text-green-600">
                                        {formatCurrency(scheme.subsidy_amount)}
                                    </p>
                                </div>
                            </div>
                        )}

                        {scheme.launched_date && (
                            <div className="flex items-center gap-3">
                                <Calendar className="w-5 h-5 text-blue-600" />
                                <div>
                                    <p className="text-sm text-gray-600">Launched</p>
                                    <p className="font-medium">{formatDate(scheme.launched_date)}</p>
                                </div>
                            </div>
                        )}

                        {scheme.last_date && (
                            <div className="flex items-center gap-3">
                                <Clock className="w-5 h-5 text-red-600" />
                                <div>
                                    <p className="text-sm text-gray-600">Application Deadline</p>
                                    <p className="font-medium text-red-600">{formatDate(scheme.last_date)}</p>
                                </div>
                            </div>
                        )}

                        {(scheme.min_land_size || scheme.max_land_size) && (
                            <div className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-orange-600" />
                                <div>
                                    <p className="text-sm text-gray-600">Land Size Requirement</p>
                                    <p className="font-medium">
                                        {scheme.min_land_size && scheme.max_land_size
                                            ? `${scheme.min_land_size} - ${scheme.max_land_size} acres`
                                            : scheme.min_land_size
                                            ? `Minimum ${scheme.min_land_size} acres`
                                            : `Maximum ${scheme.max_land_size} acres`}
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Eligibility</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {scheme.applicable_crops && scheme.applicable_crops.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Wheat className="w-5 h-5 text-green-600" />
                                    <p className="text-sm text-gray-600 font-medium">Applicable Crops</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {scheme.applicable_crops.map(crop => (
                                        <Badge key={crop} variant="outline">
                                            {crop}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                        {scheme.applicable_states && scheme.applicable_states.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <MapPin className="w-5 h-5 text-blue-600" />
                                    <p className="text-sm text-gray-600 font-medium">Applicable States</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {scheme.applicable_states.slice(0, 5).map(state => (
                                        <Badge key={state} variant="outline">
                                            {state}
                                        </Badge>
                                    ))}
                                    {scheme.applicable_states.length > 5 && (
                                        <Badge variant="outline">
                                            +{scheme.applicable_states.length - 5} more
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        )}

                        {(!scheme.applicable_crops || scheme.applicable_crops.length === 0) && 
                         (!scheme.applicable_states || scheme.applicable_states.length === 0) && (
                            <div className="text-center py-4">
                                <Users className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                                <p className="text-gray-500">Open to all eligible farmers</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Application Section */}
            <Card>
                <CardContent className="p-6">
                    <div className="text-center space-y-4">
                        <h3 className="text-xl font-semibold text-gray-900">Ready to Apply?</h3>
                        <p className="text-gray-600">
                            Make sure you have all required documents ready before starting your application.
                        </p>
                        
                        {scheme.is_active ? (
                            <div className="space-y-3">
                                {isDeadlineApproaching() && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                        <div className="flex items-center justify-center gap-2 text-red-800">
                                            <Clock className="w-5 h-5" />
                                            <p className="font-medium">
                                                Only {getDaysLeft()} days left to apply!
                                            </p>
                                        </div>
                                    </div>
                                )}
                                
                                <Button 
                                    onClick={handleApply}
                                    className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3 h-auto"
                                >
                                    Apply for This Scheme
                                </Button>
                            </div>
                        ) : (
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                <p className="text-gray-600">
                                    This scheme is currently inactive. Check back later for updates.
                                </p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}