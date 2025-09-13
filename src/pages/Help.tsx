import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { HelpCircle, Phone, Mail, MessageCircle, ChevronDown, ChevronUp, Search } from "lucide-react";

const faqs = [
    {
        question: "How do I apply for a government scheme?",
        answer: "To apply for a scheme, browse the available schemes on the dashboard, click on 'Apply Now' for your chosen scheme, fill out the application form with required details, and upload necessary documents. Your application will then be reviewed by the authorities."
    },
    {
        question: "What documents do I need to apply?",
        answer: "Common documents required include: Land ownership documents, Aadhaar card, Bank passbook, Crop details, Income certificate (if applicable), and any scheme-specific documents mentioned in the scheme details."
    },
    {
        question: "How can I track my application status?",
        answer: "You can track your application status by visiting the 'Applications' section in your dashboard. It shows real-time status updates, admin remarks, and any additional requirements for your applications."
    },
    {
        question: "How long does it take to process applications?",
        answer: "Processing time varies by scheme and state. Generally, it takes 15-30 days for document verification and approval. You'll receive notifications about any status changes or additional requirements."
    },
    {
        question: "Can I edit my profile information?",
        answer: "Yes, you can edit most of your profile information by going to the 'Profile' section and clicking 'Edit Profile'. Changes to critical information like Aadhaar number may require verification."
    },
    {
        question: "What if my application is rejected?",
        answer: "If your application is rejected, you'll see the reason in the admin remarks section. You can address the issues mentioned and reapply if eligible, or contact support for guidance."
    },
    {
        question: "How do I change my language preference?",
        answer: "You can change your language preference from the language dropdown in the top navigation. The change will be saved to your profile and applied throughout the application."
    },
    {
        question: "Are there any fees for using this platform?",
        answer: "No, this platform is completely free to use. There are no charges for browsing schemes, applying, or tracking your applications. However, individual schemes may have their own eligibility criteria and terms."
    }
];

const contactOptions = [
    {
        title: "Phone Support",
        description: "Call our helpline for immediate assistance",
        contact: "1800-123-4567",
        icon: Phone,
        available: "Mon-Fri, 9 AM - 6 PM"
    },
    {
        title: "Email Support",
        description: "Send us your queries via email",
        contact: "support@farmerschemes.gov.in",
        icon: Mail,
        available: "24/7 Response"
    },
    {
        title: "Live Chat",
        description: "Chat with our support team",
        contact: "Start Chat",
        icon: MessageCircle,
        available: "Mon-Fri, 9 AM - 6 PM"
    }
];

export default function Help() {
    const [searchTerm, setSearchTerm] = useState("");
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const filteredFAQs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleFAQ = (index: number) => {
        setExpandedFAQ(expandedFAQ === index ? null : index);
    };

    const handleContactSubmit = () => {
        // Mock form submission
        alert("Thank you for contacting us! We'll get back to you within 24 hours.");
        setContactForm({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <div className="p-4 max-w-6xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-8">
                <HelpCircle className="w-8 h-8 text-green-600" />
                <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
            </div>

            {/* Quick Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {contactOptions.map((option, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6 text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <option.icon className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">{option.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                            <Button 
                                variant="outline" 
                                className="w-full mb-2"
                                onClick={() => {
                                    if (option.title === "Phone Support") {
                                        window.open(`tel:${option.contact}`);
                                    } else if (option.title === "Email Support") {
                                        window.open(`mailto:${option.contact}`);
                                    } else {
                                        alert("Chat feature coming soon!");
                                    }
                                }}
                            >
                                {option.contact}
                            </Button>
                            <p className="text-xs text-gray-500">{option.available}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* FAQ Section */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl">Frequently Asked Questions</CardTitle>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <Input
                                    placeholder="Search FAQs..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {filteredFAQs.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">No FAQs match your search.</p>
                            ) : (
                                filteredFAQs.map((faq, index) => (
                                    <div key={index} className="border-b border-gray-100 last:border-b-0 pb-4">
                                        <button
                                            className="flex items-center justify-between w-full text-left"
                                            onClick={() => toggleFAQ(index)}
                                        >
                                            <h3 className="font-medium text-gray-900 pr-4">{faq.question}</h3>
                                            {expandedFAQ === index ? (
                                                <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                            ) : (
                                                <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                            )}
                                        </button>
                                        {expandedFAQ === index && (
                                            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        )}
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Contact Form */}
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Us</CardTitle>
                            <p className="text-sm text-gray-600">
                                Can't find what you're looking for? Send us a message.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    value={contactForm.name}
                                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={contactForm.email}
                                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                                />
                            </div>
                            <div>
                                <Label htmlFor="subject">Subject</Label>
                                <Input
                                    id="subject"
                                    value={contactForm.subject}
                                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                                />
                            </div>
                            <div>
                                <Label htmlFor="message">Message</Label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                    value={contactForm.message}
                                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                                />
                            </div>
                            <Button onClick={handleContactSubmit} className="w-full">
                                Send Message
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}