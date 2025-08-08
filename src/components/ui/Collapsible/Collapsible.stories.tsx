import type { Meta, StoryObj } from '@storybook/react';
import { ChevronDown, ChevronRight, FileText, Settings, User } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './index';

const meta: Meta<typeof Collapsible> = {
    title: 'UI/Collapsible',
    component: Collapsible,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A collapsible component for showing and hiding content. Built with Radix UI Collapsible primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic collapsible
export const Default: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full max-w-md">
                <CollapsibleTrigger asChild>
                    <Button variant="outline" className="w-full justify-between">
                        Click to expand
                        {isOpen ? (
                            <ChevronDown className="h-4 w-4" />
                        ) : (
                            <ChevronRight className="h-4 w-4" />
                        )}
                    </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-2">
                    <div className="rounded-md border px-4 py-3 text-sm">
                        <p>This is the collapsible content that can be shown or hidden.</p>
                        <p className="mt-2 text-muted-foreground">
                            You can put any content here, including forms, lists, or other
                            components.
                        </p>
                    </div>
                </CollapsibleContent>
            </Collapsible>
        );
    },
};

// Settings panel
export const SettingsPanel: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Configure your application settings</CardDescription>
                </CardHeader>
                <CardContent>
                    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                        <CollapsibleTrigger asChild>
                            <Button variant="outline" className="w-full justify-between">
                                <div className="flex items-center gap-2">
                                    <Settings className="h-4 w-4" />
                                    Advanced Settings
                                </div>
                                {isOpen ? (
                                    <ChevronDown className="h-4 w-4" />
                                ) : (
                                    <ChevronRight className="h-4 w-4" />
                                )}
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-2 mt-2">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Auto-save</span>
                                    <Badge variant="default">Enabled</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Notifications</span>
                                    <Badge variant="secondary">Disabled</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Dark mode</span>
                                    <Badge variant="outline">System</Badge>
                                </div>
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Settings panel with collapsible advanced options.',
            },
        },
    },
};

// User profile
export const UserProfile: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <Card className="w-full max-w-md">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                            <User className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle>John Doe</CardTitle>
                            <CardDescription>john.doe@example.com</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                        <CollapsibleTrigger asChild>
                            <Button variant="outline" className="w-full justify-between">
                                <div className="flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Profile Details
                                </div>
                                {isOpen ? (
                                    <ChevronDown className="h-4 w-4" />
                                ) : (
                                    <ChevronRight className="h-4 w-4" />
                                )}
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-2 mt-2">
                            <div className="space-y-3">
                                <div>
                                    <label className="text-sm font-medium">Full Name</label>
                                    <p className="text-sm text-muted-foreground">John Doe</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Location</label>
                                    <p className="text-sm text-muted-foreground">
                                        San Francisco, CA
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Bio</label>
                                    <p className="text-sm text-muted-foreground">
                                        Software engineer with 5+ years of experience in web
                                        development.
                                    </p>
                                </div>
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'User profile with collapsible details section.',
            },
        },
    },
};

// FAQ style
export const FAQ: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <div className="w-full max-w-2xl">
                <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                    <CollapsibleTrigger asChild>
                        <Button variant="ghost" className="w-full justify-between p-4 h-auto">
                            <div className="text-left">
                                <h3 className="font-semibold">How do I reset my password?</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Learn how to reset your account password
                                </p>
                            </div>
                            {isOpen ? (
                                <ChevronDown className="h-4 w-4" />
                            ) : (
                                <ChevronRight className="h-4 w-4" />
                            )}
                        </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="px-4 pb-4">
                        <div className="space-y-3 text-sm">
                            <p>To reset your password, follow these steps:</p>
                            <ol className="list-decimal list-inside space-y-1">
                                <li>Go to the login page</li>
                                <li>Click "Forgot Password"</li>
                                <li>Enter your email address</li>
                                <li>Check your email for reset instructions</li>
                                <li>Follow the link and create a new password</li>
                            </ol>
                            <div className="flex gap-2 mt-4">
                                <Badge variant="secondary">Security</Badge>
                                <Badge variant="outline">Account</Badge>
                            </div>
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'FAQ-style collapsible with detailed content and badges.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <div className="w-full max-w-md">
                <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                    <CollapsibleTrigger asChild>
                        <Button
                            variant="outline"
                            className="w-full justify-between border-purple-200 text-purple-700 hover:bg-purple-50"
                        >
                            <div className="flex items-center gap-2">
                                <Settings className="h-4 w-4" />
                                Custom Styled Panel
                            </div>
                            {isOpen ? (
                                <ChevronDown className="h-4 w-4" />
                            ) : (
                                <ChevronRight className="h-4 w-4" />
                            )}
                        </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2 mt-2">
                        <div className="rounded-md border-2 border-purple-200 bg-purple-50 px-4 py-3 text-sm">
                            <p className="text-purple-800">
                                This collapsible has custom purple styling with colored borders and
                                background.
                            </p>
                            <p className="text-purple-600 mt-2">
                                The content area also has custom styling to match the theme.
                            </p>
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Collapsible with custom purple styling and themed content.',
            },
        },
    },
};

// Multiple collapsibles
export const MultipleCollapsibles: Story = {
    render: () => {
        const [openItems, setOpenItems] = useState<Set<string>>(new Set());

        const toggleItem = (item: string) => {
            const newOpenItems = new Set(openItems);
            if (newOpenItems.has(item)) {
                newOpenItems.delete(item);
            } else {
                newOpenItems.add(item);
            }
            setOpenItems(newOpenItems);
        };

        const items = [
            { id: 'item1', title: 'Section 1', content: 'Content for section 1' },
            { id: 'item2', title: 'Section 2', content: 'Content for section 2' },
            { id: 'item3', title: 'Section 3', content: 'Content for section 3' },
        ];

        return (
            <div className="w-full max-w-md space-y-2">
                {items.map((item) => (
                    <Collapsible
                        key={item.id}
                        open={openItems.has(item.id)}
                        onOpenChange={() => toggleItem(item.id)}
                    >
                        <CollapsibleTrigger asChild>
                            <Button variant="outline" className="w-full justify-between">
                                {item.title}
                                {openItems.has(item.id) ? (
                                    <ChevronDown className="h-4 w-4" />
                                ) : (
                                    <ChevronRight className="h-4 w-4" />
                                )}
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-2">
                            <div className="rounded-md border px-4 py-3 text-sm">
                                {item.content}
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                ))}
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Multiple collapsible sections with independent state management.',
            },
        },
    },
};

// Form section
export const FormSection: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Contact Form</CardTitle>
                    <CardDescription>Send us a message</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Name</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="Enter your name"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <input
                            type="email"
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="Enter your email"
                        />
                    </div>

                    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                        <CollapsibleTrigger asChild>
                            <Button variant="outline" className="w-full justify-between">
                                <div className="flex items-center gap-2">
                                    <Settings className="h-4 w-4" />
                                    Additional Options
                                </div>
                                {isOpen ? (
                                    <ChevronDown className="h-4 w-4" />
                                ) : (
                                    <ChevronRight className="h-4 w-4" />
                                )}
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-2 mt-2">
                            <div className="space-y-3">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full px-3 py-2 border rounded-md"
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Subject</label>
                                    <select className="w-full px-3 py-2 border rounded-md">
                                        <option>General Inquiry</option>
                                        <option>Support</option>
                                        <option>Feedback</option>
                                    </select>
                                </div>
                            </div>
                        </CollapsibleContent>
                    </Collapsible>

                    <Button className="w-full">Send Message</Button>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Form with collapsible additional options section.',
            },
        },
    },
};
