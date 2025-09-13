import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { FileText, Clock, CheckCircle, XCircle, Calendar } from "lucide-react";
import { Application, ApplicationData } from "../entities/Application";
import { Scheme, SchemeData } from "../entities/Scheme";
import { formatDate, formatCurrency } from "../utils";

const statusIcons = {
    submitted: Clock,
    under_review: Clock,
    approved: CheckCircle,
    rejected: XCircle
};

const statusColors = {
    submitted: "bg-blue-100 text-blue-800",
    under_review: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800"
};

export default function ApplicationStatus() {
    const [applications, setApplications] = useState<ApplicationData[]>([]);
    const [schemes, setSchemes] = useState<SchemeData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [applicationsData, schemesData] = await Promise.all([
                Application.list(),
                Scheme.list()
            ]);
            setApplications(applicationsData);
            setSchemes(schemesData);
        } catch (error) {
            console.error("Error loading applications:", error);
        }
        setIsLoading(false);
    };

    const getSchemeTitle = (schemeId: string) => {
        const scheme = schemes.find(s => s.id === schemeId);
        return scheme?.title || "Unknown Scheme";
    };

    if (isLoading) {
        return (
            <div className="p-4 space-y-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded mb-4"></div>
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 bg-gray-200 rounded-lg mb-4"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-green-600" />
                <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
            </div>

            {applications.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Applications Yet</h3>
                        <p className="text-gray-500 mb-4">You haven't applied for any schemes yet.</p>
                        <Button onClick={() => window.location.href = '/dashboard'}>
                            Browse Schemes
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {applications.map((application) => {
                        const StatusIcon = statusIcons[application.status];
                        return (
                            <Card key={application.id} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg mb-2">
                                                {getSchemeTitle(application.scheme_id)}
                                            </CardTitle>
                                            <p className="text-sm text-gray-600 mb-2">
                                                Application #{application.application_number}
                                            </p>
                                        </div>
                                        <Badge className={statusColors[application.status]}>
                                            <StatusIcon className="w-3 h-3 mr-1" />
                                            {application.status.replace('_', ' ').toUpperCase()}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-gray-500" />
                                            <span className="text-gray-600">
                                                Applied: {formatDate(application.created_at)}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-gray-500" />
                                            <span className="text-gray-600">
                                                Updated: {formatDate(application.updated_at)}
                                            </span>
                                        </div>

                                        {application.amount_sanctioned && (
                                            <div className="flex items-center gap-2">
                                                <span className="text-green-600 font-medium">
                                                    Sanctioned: {formatCurrency(application.amount_sanctioned)}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {application.admin_remarks && (
                                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                            <p className="text-sm text-gray-700">
                                                <strong>Admin Remarks:</strong> {application.admin_remarks}
                                            </p>
                                        </div>
                                    )}

                                    {application.documents && application.documents.length > 0 && (
                                        <div className="mt-4">
                                            <p className="text-sm font-medium text-gray-700 mb-2">Documents:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {application.documents.map((doc, index) => (
                                                    <Badge key={index} variant="outline" className="text-xs">
                                                        {doc.document_type}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}