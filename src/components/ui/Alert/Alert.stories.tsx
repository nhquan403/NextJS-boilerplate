import type { Meta, StoryObj } from '@storybook/react';
import { AlertCircle, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './index';

const meta: Meta<typeof Alert> = {
    title: 'UI/Alert',
    component: Alert,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'An alert component for displaying important messages to users. Built with class-variance-authority for flexible styling.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['default', 'destructive'],
            description: 'The visual style variant of the alert',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default alert
export const Default: Story = {
    render: () => (
        <Alert>
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>You can add components to your app using the cli.</AlertDescription>
        </Alert>
    ),
};

// Destructive alert
export const Destructive: Story = {
    render: () => (
        <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Destructive alert for error messages and warnings.',
            },
        },
    },
};

// Success alert
export const Success: Story = {
    render: () => (
        <Alert className="border-green-200 bg-green-50 text-green-800">
            <CheckCircle className="h-4 w-4" />
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>Your changes have been saved successfully.</AlertDescription>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Success alert with custom green styling.',
            },
        },
    },
};

// Warning alert
export const Warning: Story = {
    render: () => (
        <Alert className="border-yellow-200 bg-yellow-50 text-yellow-800">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>
                Your account will expire in 7 days. Please renew your subscription.
            </AlertDescription>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Warning alert with custom yellow styling.',
            },
        },
    },
};

// Info alert
export const Info: Story = {
    render: () => (
        <Alert className="border-blue-200 bg-blue-50 text-blue-800">
            <AlertTitle>Information</AlertTitle>
            <AlertDescription>
                We've updated our privacy policy. Please review the changes.
            </AlertDescription>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Info alert with custom blue styling.',
            },
        },
    },
};

// Without icon
export const WithoutIcon: Story = {
    render: () => (
        <Alert>
            <AlertTitle>No Icon</AlertTitle>
            <AlertDescription>
                This alert doesn't have an icon. It uses the default styling.
            </AlertDescription>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Alert without an icon, using default styling.',
            },
        },
    },
};

// With action
export const WithAction: Story = {
    render: () => (
        <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Update available</AlertTitle>
            <AlertDescription>
                A new version is available. Would you like to update now?
            </AlertDescription>
            <div className="mt-2 flex gap-2">
                <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                    Update Now
                </button>
                <button className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded hover:bg-gray-300">
                    Later
                </button>
            </div>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Alert with action buttons for user interaction.',
            },
        },
    },
};

// Dismissible alert
export const Dismissible: Story = {
    render: () => (
        <Alert className="relative">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Dismissible Alert</AlertTitle>
            <AlertDescription>
                This alert can be dismissed by clicking the X button.
            </AlertDescription>
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                <XCircle className="h-4 w-4" />
            </button>
        </Alert>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Alert with a dismiss button in the top-right corner.',
            },
        },
    },
};

// Multiple alerts
export const MultipleAlerts: Story = {
    render: () => (
        <div className="space-y-4">
            <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Success</AlertTitle>
                <AlertDescription>Your profile has been updated successfully.</AlertDescription>
            </Alert>

            <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Failed to save changes. Please try again.</AlertDescription>
            </Alert>

            <Alert className="border-yellow-200 bg-yellow-50 text-yellow-800">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>Your session will expire in 30 minutes.</AlertDescription>
            </Alert>

            <Alert className="border-blue-200 bg-blue-50 text-blue-800">
                <AlertTitle>Info</AlertTitle>
                <AlertDescription>
                    New features are available in the latest update.
                </AlertDescription>
            </Alert>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple alerts showing different types and styles.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4">
            <Alert className="border-purple-200 bg-purple-50 text-purple-800">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Custom Purple</AlertTitle>
                <AlertDescription>This alert has custom purple styling.</AlertDescription>
            </Alert>

            <Alert className="border-pink-200 bg-pink-50 text-pink-800 rounded-xl">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Rounded Alert</AlertTitle>
                <AlertDescription>
                    This alert has rounded corners and pink styling.
                </AlertDescription>
            </Alert>

            <Alert className="border-2 border-dashed border-gray-300 bg-gray-50">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Dashed Border</AlertTitle>
                <AlertDescription>
                    This alert has a dashed border and gray styling.
                </AlertDescription>
            </Alert>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Alerts with custom styling using Tailwind CSS classes.',
            },
        },
    },
};

// Form validation alerts
export const FormValidation: Story = {
    render: () => (
        <div className="space-y-4">
            <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Validation Error</AlertTitle>
                <AlertDescription>
                    Please fix the following errors:
                    <ul className="mt-1 list-disc list-inside">
                        <li>Email is required</li>
                        <li>Password must be at least 8 characters</li>
                    </ul>
                </AlertDescription>
            </Alert>

            <Alert className="border-green-200 bg-green-50 text-green-800">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Form Submitted</AlertTitle>
                <AlertDescription>
                    Your form has been submitted successfully. We'll get back to you soon.
                </AlertDescription>
            </Alert>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Alerts used for form validation feedback.',
            },
        },
    },
};
