import type { Meta, StoryObj } from '@storybook/react';
import { BookOpen, FileText, HelpCircle, Settings, User } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './index';

const meta: Meta<typeof Accordion> = {
    title: 'UI/Accordion',
    component: Accordion,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A collapsible content component for organizing information. Built with Radix UI Accordion primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: { type: 'select' },
            options: ['single', 'multiple'],
            description: 'Type of accordion (single or multiple items open)',
        },
        collapsible: {
            control: { type: 'boolean' },
            description: 'Whether all items can be collapsed',
        },
    },
    args: {
        type: 'single',
        collapsible: true,
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic accordion
export const Default: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-full max-w-md">
            <AccordionItem value="item-1">
                <AccordionTrigger>What is an accordion?</AccordionTrigger>
                <AccordionContent>
                    An accordion is a vertically stacked set of interactive headings that each
                    contain a title, content snippet, or thumbnail representing a section of
                    content. The headings function as controls that enable users to reveal or hide
                    their associated sections of content.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger>How does it work?</AccordionTrigger>
                <AccordionContent>
                    Accordions are useful when you want to toggle between hiding and showing large
                    amounts of content. They help organize information in a way that reduces
                    cognitive load and improves user experience.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger>When should I use it?</AccordionTrigger>
                <AccordionContent>
                    Use accordions when you have multiple sections of content that users might want
                    to access selectively. They're great for FAQs, settings panels, and any content
                    that benefits from progressive disclosure.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
};

// Multiple accordion
export const Multiple: Story = {
    render: () => (
        <Accordion type="multiple" className="w-full max-w-md">
            <AccordionItem value="item-1">
                <AccordionTrigger>Section 1</AccordionTrigger>
                <AccordionContent>
                    This is the content for section 1. You can have multiple sections open at the
                    same time.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger>Section 2</AccordionTrigger>
                <AccordionContent>
                    This is the content for section 2. Multiple sections can be expanded
                    simultaneously.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger>Section 3</AccordionTrigger>
                <AccordionContent>
                    This is the content for section 3. Users can open and close sections
                    independently.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Accordion with multiple sections that can be open simultaneously.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-full max-w-md">
            <AccordionItem value="item-1">
                <AccordionTrigger className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    User Profile
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-2">
                        <p>Manage your account settings and preferences.</p>
                        <div className="flex gap-2">
                            <Button size="sm">Edit Profile</Button>
                            <Button size="sm" variant="outline">
                                View Settings
                            </Button>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Settings
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-2">
                        <p>Configure your application preferences.</p>
                        <div className="flex gap-2">
                            <Button size="sm">General</Button>
                            <Button size="sm" variant="outline">
                                Privacy
                            </Button>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4" />
                    Help & Support
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-2">
                        <p>Get help and find answers to common questions.</p>
                        <div className="flex gap-2">
                            <Button size="sm">Contact Support</Button>
                            <Button size="sm" variant="outline">
                                FAQ
                            </Button>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Accordion with icons and action buttons in content.',
            },
        },
    },
};

// FAQ style
export const FAQ: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-full max-w-2xl">
            <AccordionItem value="item-1">
                <AccordionTrigger>How do I reset my password?</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-3">
                        <p>To reset your password, follow these steps:</p>
                        <ol className="list-decimal list-inside space-y-1 text-sm">
                            <li>Go to the login page</li>
                            <li>Click "Forgot Password"</li>
                            <li>Enter your email address</li>
                            <li>Check your email for reset instructions</li>
                            <li>Follow the link and create a new password</li>
                        </ol>
                        <div className="flex gap-2">
                            <Badge variant="secondary">Security</Badge>
                            <Badge variant="outline">Account</Badge>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-3">
                        <p>We accept the following payment methods:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>Credit cards (Visa, MasterCard, American Express)</li>
                            <li>Debit cards</li>
                            <li>PayPal</li>
                            <li>Apple Pay</li>
                            <li>Google Pay</li>
                        </ul>
                        <div className="flex gap-2">
                            <Badge variant="secondary">Payment</Badge>
                            <Badge variant="outline">Billing</Badge>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger>How can I contact customer support?</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-3">
                        <p>You can reach our customer support team through:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>Email: support@example.com</li>
                            <li>Phone: 1-800-123-4567</li>
                            <li>Live chat (available 24/7)</li>
                            <li>Help center documentation</li>
                        </ul>
                        <div className="flex gap-2">
                            <Button size="sm">Contact Support</Button>
                            <Button size="sm" variant="outline">
                                View Help Center
                            </Button>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    parameters: {
        docs: {
            description: {
                story: 'FAQ-style accordion with detailed content and badges.',
            },
        },
    },
};

// Settings panel
export const SettingsPanel: Story = {
    render: () => (
        <Accordion type="multiple" className="w-full max-w-md">
            <AccordionItem value="notifications">
                <AccordionTrigger className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Notifications
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Email notifications</span>
                            <Badge variant="default">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Push notifications</span>
                            <Badge variant="secondary">Disabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">SMS notifications</span>
                            <Badge variant="outline">Optional</Badge>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="privacy">
                <AccordionTrigger className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Privacy
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Profile visibility</span>
                            <Badge variant="default">Public</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Data sharing</span>
                            <Badge variant="destructive">Disabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Analytics</span>
                            <Badge variant="secondary">Enabled</Badge>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="security">
                <AccordionTrigger className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Security
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Two-factor auth</span>
                            <Badge variant="destructive">Disabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Login alerts</span>
                            <Badge variant="default">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Session timeout</span>
                            <Badge variant="outline">30 minutes</Badge>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Settings panel accordion with status badges.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-full max-w-md">
            <AccordionItem value="item-1" className="border-2 border-blue-200 rounded-lg mb-2">
                <AccordionTrigger className="text-blue-600 font-bold hover:text-blue-800">
                    Blue Styled Section
                </AccordionTrigger>
                <AccordionContent className="text-blue-700">
                    This accordion item has custom blue styling with rounded borders and colored
                    text.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-2 border-green-200 rounded-lg mb-2">
                <AccordionTrigger className="text-green-600 font-bold hover:text-green-800">
                    Green Styled Section
                </AccordionTrigger>
                <AccordionContent className="text-green-700">
                    This accordion item has custom green styling with different colors and hover
                    effects.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-2 border-purple-200 rounded-lg">
                <AccordionTrigger className="text-purple-600 font-bold hover:text-purple-800">
                    Purple Styled Section
                </AccordionTrigger>
                <AccordionContent className="text-purple-700">
                    This accordion item has custom purple styling with unique border and text
                    colors.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Accordion with custom colors and styling.',
            },
        },
    },
};

// Disabled state
export const Disabled: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-full max-w-md">
            <AccordionItem value="item-1">
                <AccordionTrigger>Enabled Section</AccordionTrigger>
                <AccordionContent>
                    This section is enabled and can be opened and closed.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" disabled>
                <AccordionTrigger>Disabled Section</AccordionTrigger>
                <AccordionContent>
                    This section is disabled and cannot be interacted with.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger>Another Enabled Section</AccordionTrigger>
                <AccordionContent>This section is also enabled and functional.</AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Accordion with disabled sections.',
            },
        },
    },
};
