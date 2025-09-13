import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Bell, Calendar, Info, AlertCircle, CheckCircle } from "lucide-react";
import { formatDate, getTimeAgo } from "../utils";

interface NotificationData {
    id: string;
    type: 'info' | 'warning' | 'success' | 'deadline';
    title: string;
    message: string;
    date: string;
    read: boolean;
}

const mockNotifications: NotificationData[] = [
    {
        id: '1',
        type: 'deadline',
        title: 'Application Deadline Approaching',
        message: 'Your Crop Insurance Scheme application deadline is in 5 days. Please submit all required documents.',
        date: '2024-01-20T10:30:00Z',
        read: false
    },
    {
        id: '2',
        type: 'success',
        title: 'Application Approved',
        message: 'Your PM-KISAN scheme application has been approved. Amount will be credited to your bank account within 7 days.',
        date: '2024-01-18T14:20:00Z',
        read: false
    },
    {
        id: '3',
        type: 'info',
        title: 'New Scheme Available',
        message: 'A new Solar Pump Subsidy scheme is now available for farmers in your state. Check it out!',
        date: '2024-01-15T09:00:00Z',
        read: true
    },
    {
        id: '4',
        type: 'warning',
        title: 'Document Verification Required',
        message: 'Additional documents required for your Organic Farming scheme application. Please upload within 3 days.',
        date: '2024-01-12T16:45:00Z',
        read: true
    }
];

const notificationIcons = {
    info: Info,
    warning: AlertCircle,
    success: CheckCircle,
    deadline: Calendar
};

const notificationColors = {
    info: "bg-blue-100 text-blue-800",
    warning: "bg-yellow-100 text-yellow-800", 
    success: "bg-green-100 text-green-800",
    deadline: "bg-red-100 text-red-800"
};

export default function Notifications() {
    const unreadCount = mockNotifications.filter(n => !n.read).length;

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Bell className="w-8 h-8 text-green-600" />
                    <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                    {unreadCount > 0 && (
                        <Badge className="bg-red-500 text-white">
                            {unreadCount} unread
                        </Badge>
                    )}
                </div>
            </div>

            {mockNotifications.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12">
                        <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Notifications</h3>
                        <p className="text-gray-500">You're all caught up! Check back later for updates.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {mockNotifications.map((notification) => {
                        const Icon = notificationIcons[notification.type];
                        return (
                            <Card 
                                key={notification.id} 
                                className={`hover:shadow-md transition-shadow ${
                                    !notification.read ? 'border-l-4 border-l-green-500 bg-green-50/20' : ''
                                }`}
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3 flex-1">
                                            <div className={`p-2 rounded-lg ${notificationColors[notification.type]}`}>
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <div className="flex-1">
                                                <CardTitle className="text-lg mb-1">
                                                    {notification.title}
                                                    {!notification.read && (
                                                        <span className="ml-2 w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                                                    )}
                                                </CardTitle>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    {notification.message}
                                                </p>
                                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                                    <span>{getTimeAgo(notification.date)}</span>
                                                    <span>{formatDate(notification.date)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}