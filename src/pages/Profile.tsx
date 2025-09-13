import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { UserIcon, MapPin, Banknote, Edit3, Save, X } from "lucide-react";
import { User, UserData } from "../entities/User";

export default function Profile() {
    const [user, setUser] = useState<UserData | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState<Partial<UserData>>({});

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        setIsLoading(true);
        try {
            const userData = await User.me();
            setUser(userData);
            setFormData(userData);
        } catch (error) {
            console.error("Error loading user:", error);
        }
        setIsLoading(false);
    };

    const handleEdit = () => {
        setIsEditing(true);
        setFormData(user || {});
    };

    const handleCancel = () => {
        setIsEditing(false);
        setFormData(user || {});
    };

    const handleSave = async () => {
        try {
            const updatedUser = await User.updateMyUserData(formData);
            setUser(updatedUser);
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Error updating profile. Please try again.");
        }
    };

    const handleInputChange = (field: keyof UserData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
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

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <UserIcon className="w-8 h-8 text-green-600" />
                    <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
                </div>
                {!isEditing ? (
                    <Button onClick={handleEdit} className="flex items-center gap-2">
                        <Edit3 className="w-4 h-4" />
                        Edit Profile
                    </Button>
                ) : (
                    <div className="flex gap-2">
                        <Button onClick={handleSave} className="flex items-center gap-2">
                            <Save className="w-4 h-4" />
                            Save
                        </Button>
                        <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
                            <X className="w-4 h-4" />
                            Cancel
                        </Button>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Personal Information */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <UserIcon className="w-5 h-5 text-green-600" />
                            <CardTitle>Personal Information</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Full Name</Label>
                                {isEditing ? (
                                    <Input
                                        value={formData.full_name || ""}
                                        onChange={(e) => handleInputChange("full_name", e.target.value)}
                                    />
                                ) : (
                                    <p className="text-gray-900 font-medium">{user?.full_name || "Not provided"}</p>
                                )}
                            </div>
                            <div>
                                <Label>Email</Label>
                                <p className="text-gray-900 font-medium">{user?.email}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <Label>Village</Label>
                                {isEditing ? (
                                    <Input
                                        value={formData.village || ""}
                                        onChange={(e) => handleInputChange("village", e.target.value)}
                                    />
                                ) : (
                                    <p className="text-gray-900 font-medium">{user?.village || "Not provided"}</p>
                                )}
                            </div>
                            <div>
                                <Label>District</Label>
                                {isEditing ? (
                                    <Input
                                        value={formData.district || ""}
                                        onChange={(e) => handleInputChange("district", e.target.value)}
                                    />
                                ) : (
                                    <p className="text-gray-900 font-medium">{user?.district || "Not provided"}</p>
                                )}
                            </div>
                            <div>
                                <Label>State</Label>
                                {isEditing ? (
                                    <Input
                                        value={formData.state || ""}
                                        onChange={(e) => handleInputChange("state", e.target.value)}
                                    />
                                ) : (
                                    <p className="text-gray-900 font-medium">{user?.state || "Not provided"}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <Label>Aadhaar Number</Label>
                            <p className="text-gray-900 font-medium">
                                {user?.aadhaar_number ? `****-****-${user.aadhaar_number.slice(-4)}` : "Not provided"}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Profile Status */}
                <Card>
                    <CardHeader>
                        <CardTitle>Profile Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-center">
                            <Badge className={user?.profile_completed ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                                {user?.profile_completed ? "Complete" : "Incomplete"}
                            </Badge>
                        </div>
                        
                        <div>
                            <Label>Member Since</Label>
                            <p className="text-gray-900 font-medium">
                                {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'long',
                                    year: 'numeric'
                                }) : "Unknown"}
                            </p>
                        </div>

                        <div>
                            <Label>Language Preference</Label>
                            <p className="text-gray-900 font-medium capitalize">
                                {user?.language_preference || "English"}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Farming Information */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-green-600" />
                            <CardTitle>Farming Information</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label>Crops Grown</Label>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {user?.crops && user.crops.length > 0 ? (
                                    user.crops.map(crop => (
                                        <Badge key={crop} variant="secondary">
                                            {crop}
                                        </Badge>
                                    ))
                                ) : (
                                    <p className="text-gray-500">No crops specified</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <Label>Land Size</Label>
                            <p className="text-gray-900 font-medium">
                                {user?.land_size ? `${user.land_size} acres` : "Not specified"}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Bank Details */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Banknote className="w-5 h-5 text-green-600" />
                            <CardTitle>Bank Details</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label>Account Number</Label>
                            <p className="text-gray-900 font-medium">
                                {user?.bank_account ? `****-****-${user.bank_account.slice(-4)}` : "Not provided"}
                            </p>
                        </div>

                        <div>
                            <Label>IFSC Code</Label>
                            <p className="text-gray-900 font-medium">
                                {user?.ifsc_code || "Not provided"}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}