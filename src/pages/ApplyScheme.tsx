import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Upload, FileText, AlertCircle } from "lucide-react";
import { Scheme, SchemeData } from "../entities/Scheme";
import { Application } from "../entities/Application";
import { User, UserData } from "../entities/User";

export default function ApplyScheme() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [scheme, setScheme] = useState<SchemeData | null>(null);
    const [user, setUser] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        crop_area: "",
        expected_yield: "",
        farming_experience: "",
        previous_schemes: "",
        additional_info: ""
    });
    const [documents, setDocuments] = useState<{[key: string]: File | null}>({
        land_documents: null,
        identity_proof: null,
        bank_passbook: null,
        crop_details: null
    });

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        if (!id) return;
        
        setIsLoading(true);
        try {
            const [schemeData, userData] = await Promise.all([
                Scheme.getById(id),
                User.me()
            ]);
            setScheme(schemeData);
            setUser(userData);
        } catch (error) {
            console.error("Error loading data:", error);
        }
        setIsLoading(false);
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileChange = (field: string, file: File | null) => {
        setDocuments(prev => ({
            ...prev,
            [field]: file
        }));
    };

    const handleSubmit = async () => {
        if (!scheme || !user) return;

        // Validate required fields
        if (!formData.crop_area || !documents.land_documents || !documents.identity_proof) {
            alert("Please fill in all required fields and upload mandatory documents.");
            return;
        }

        setIsSubmitting(true);
        try {
            // Mock document upload and application creation
            const uploadedDocuments = Object.entries(documents)
                .filter(([_, file]) => file !== null)
                .map(([type, file]) => ({
                    document_type: type.replace('_', ' ').toUpperCase(),
                    file_url: `https://mock-storage.com/${file!.name}`,
                    uploaded_date: new Date().toISOString()
                }));

            await Application.create({
                scheme_id: scheme.id,
                submitted_data: formData,
                documents: uploadedDocuments
            });

            alert("Application submitted successfully! You can track its status in the Applications section.");
            navigate('/applications');
        } catch (error) {
            console.error("Error submitting application:", error);
            alert("Error submitting application. Please try again.");
        }
        setIsSubmitting(false);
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
                        <Button onClick={() => navigate('/dashboard')}>
                            Back to Dashboard
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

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
                <h1 className="text-2xl font-bold text-gray-900">Apply for Scheme</h1>
            </div>

            {/* Scheme Info */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">{scheme.title}</CardTitle>
                    <Badge variant={scheme.scheme_type === 'central' ? 'default' : 'secondary'}>
                        {scheme.scheme_type === 'central' ? 'Central Government' : 'State Government'}
                    </Badge>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600">{scheme.description}</p>
                </CardContent>
            </Card>

            {/* User Info Check */}
            {!user?.profile_completed && (
                <Card className="border-yellow-200 bg-yellow-50">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <AlertCircle className="w-5 h-5 text-yellow-600" />
                            <div>
                                <p className="font-medium text-yellow-800">Profile Incomplete</p>
                                <p className="text-sm text-yellow-700">
                                    Please complete your profile before applying for schemes.
                                </p>
                            </div>
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => navigate('/profile-setup')}
                            >
                                Complete Profile
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Application Form */}
            <Card>
                <CardHeader>
                    <CardTitle>Application Form</CardTitle>
                    <p className="text-sm text-gray-600">
                        Please provide accurate information. All fields marked with * are mandatory.
                    </p>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Farming Details */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Farming Details</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="crop_area">Crop Area (in acres) *</Label>
                                <Input
                                    id="crop_area"
                                    type="number"
                                    step="0.1"
                                    value={formData.crop_area}
                                    onChange={(e) => handleInputChange("crop_area", e.target.value)}
                                    placeholder="e.g., 2.5"
                                />
                            </div>
                            
                            <div>
                                <Label htmlFor="expected_yield">Expected Yield (in tons)</Label>
                                <Input
                                    id="expected_yield"
                                    type="number"
                                    step="0.1"
                                    value={formData.expected_yield}
                                    onChange={(e) => handleInputChange("expected_yield", e.target.value)}
                                    placeholder="e.g., 3.2"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="farming_experience">Farming Experience (in years)</Label>
                            <Input
                                id="farming_experience"
                                type="number"
                                value={formData.farming_experience}
                                onChange={(e) => handleInputChange("farming_experience", e.target.value)}
                                placeholder="e.g., 10"
                            />
                        </div>

                        <div>
                            <Label htmlFor="previous_schemes">Previous Government Schemes Availed</Label>
                            <Input
                                id="previous_schemes"
                                value={formData.previous_schemes}
                                onChange={(e) => handleInputChange("previous_schemes", e.target.value)}
                                placeholder="List any previous schemes you've benefited from"
                            />
                        </div>

                        <div>
                            <Label htmlFor="additional_info">Additional Information</Label>
                            <textarea
                                id="additional_info"
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                value={formData.additional_info}
                                onChange={(e) => handleInputChange("additional_info", e.target.value)}
                                placeholder="Any additional information that might help your application"
                            />
                        </div>
                    </div>

                    {/* Document Upload */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Document Upload</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries({
                                land_documents: "Land Ownership Documents *",
                                identity_proof: "Identity Proof (Aadhaar/PAN) *",
                                bank_passbook: "Bank Passbook",
                                crop_details: "Crop Details/Survey Report"
                            }).map(([key, label]) => (
                                <div key={key} className="space-y-2">
                                    <Label>{label}</Label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                        <p className="text-sm text-gray-600 mb-2">
                                            {documents[key] ? documents[key]!.name : "Click to upload or drag and drop"}
                                        </p>
                                        <Input
                                            type="file"
                                            className="hidden"
                                            id={key}
                                            accept=".pdf,.jpg,.jpeg,.png"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0] || null;
                                                handleFileChange(key, file);
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => document.getElementById(key)?.click()}
                                        >
                                            {documents[key] ? "Change File" : "Choose File"}
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-sm text-blue-800">
                                <strong>Note:</strong> Upload clear, readable documents in PDF, JPG, or PNG format. 
                                Maximum file size: 5MB per document.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Submit Section */}
            <Card>
                <CardContent className="p-6">
                    <div className="text-center space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900">Review & Submit</h3>
                        <p className="text-gray-600">
                            Please review all information before submitting. You can track your application status 
                            in the Applications section after submission.
                        </p>
                        
                        <div className="flex gap-4 justify-center">
                            <Button 
                                variant="outline" 
                                onClick={() => navigate(-1)}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </Button>
                            <Button 
                                onClick={handleSubmit}
                                disabled={isSubmitting || !user?.profile_completed}
                                className="bg-green-600 hover:bg-green-700"
                            >
                                {isSubmitting ? "Submitting..." : "Submit Application"}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}