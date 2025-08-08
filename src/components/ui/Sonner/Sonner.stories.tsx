import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { toast } from 'sonner';
import { Toaster } from './index';

const meta: Meta<typeof Toaster> = {
    title: 'UI/Sonner',
    component: Toaster,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A toast notification component using Sonner for beautiful, accessible toast notifications.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic toast
export const Default: Story = {
    render: () => {
        const showToast = () => {
            toast('This is a basic toast notification');
        };

        return (
            <div className="space-y-4">
                <Button onClick={showToast}>Show Toast</Button>
                <Toaster />
            </div>
        );
    },
};

// Success toast
export const Success: Story = {
    render: () => {
        const showSuccessToast = () => {
            toast.success('Success! Your changes have been saved.');
        };

        return (
            <div className="space-y-4">
                <Button onClick={showSuccessToast} variant="default">
                    Show Success Toast
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Success toast notification with green styling.',
            },
        },
    },
};

// Error toast
export const Error: Story = {
    render: () => {
        const showErrorToast = () => {
            toast.error('Error! Something went wrong.');
        };

        return (
            <div className="space-y-4">
                <Button onClick={showErrorToast} variant="destructive">
                    Show Error Toast
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Error toast notification with red styling.',
            },
        },
    },
};

// Warning toast
export const Warning: Story = {
    render: () => {
        const showWarningToast = () => {
            toast.warning('Warning! Please check your input.');
        };

        return (
            <div className="space-y-4">
                <Button onClick={showWarningToast} variant="outline">
                    Show Warning Toast
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Warning toast notification with yellow styling.',
            },
        },
    },
};

// Info toast
export const Info: Story = {
    render: () => {
        const showInfoToast = () => {
            toast.info('Info: This is an informational message.');
        };

        return (
            <div className="space-y-4">
                <Button onClick={showInfoToast} variant="secondary">
                    Show Info Toast
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Info toast notification with blue styling.',
            },
        },
    },
};

// Toast with description
export const WithDescription: Story = {
    render: () => {
        const showToastWithDescription = () => {
            toast('File uploaded successfully', {
                description: 'Your file has been uploaded to the cloud storage.',
            });
        };

        return (
            <div className="space-y-4">
                <Button onClick={showToastWithDescription}>
                    Show Toast with Description
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toast with title and description.',
            },
        },
    },
};

// Toast with action
export const WithAction: Story = {
    render: () => {
        const showToastWithAction = () => {
            toast('Message sent', {
                description: 'Your message has been sent successfully.',
                action: {
                    label: 'Undo',
                    onClick: () => console.log('Undo clicked'),
                },
            });
        };

        return (
            <div className="space-y-4">
                <Button onClick={showToastWithAction}>
                    Show Toast with Action
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toast with action button for undo functionality.',
            },
        },
    },
};

// Toast with promise
export const WithPromise: Story = {
    render: () => {
        const showPromiseToast = () => {
            const promise = new Promise((resolve, reject) => {
                setTimeout(() => {
                    Math.random() > 0.5 ? resolve('Success!') : reject('Error!');
                }, 2000);
            });

            toast.promise(promise, {
                loading: 'Uploading file...',
                success: 'File uploaded successfully!',
                error: 'Upload failed. Please try again.',
            });
        };

        return (
            <div className="space-y-4">
                <Button onClick={showPromiseToast}>
                    Show Promise Toast
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toast that shows loading, success, or error states based on a promise.',
            },
        },
    },
};

// Multiple toasts
export const MultipleToasts: Story = {
    render: () => {
        const showMultipleToasts = () => {
            toast('First notification');
            setTimeout(() => toast.success('Second notification'), 500);
            setTimeout(() => toast.error('Third notification'), 1000);
            setTimeout(() => toast.warning('Fourth notification'), 1500);
        };

        return (
            <div className="space-y-4">
                <Button onClick={showMultipleToasts}>
                    Show Multiple Toasts
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Multiple toasts appearing in sequence.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const showCustomToast = () => {
            toast('Custom styled toast', {
                description: 'This toast has custom styling.',
                style: {
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                },
            });
        };

        return (
            <div className="space-y-4">
                <Button onClick={showCustomToast} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    Show Custom Toast
                </Button>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toast with custom gradient styling.',
            },
        },
    },
};

// Toast in card
export const InCard: Story = {
    render: () => {
        const showToast = () => {
            toast.success('Notification sent!', {
                description: 'Your notification has been sent to all users.',
            });
        };

        return (
            <Card className="w-[400px]">
                <CardHeader>
                    <CardTitle>Notification System</CardTitle>
                    <CardDescription>
                        Send notifications to users with toast feedback.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                            Click the button below to send a notification and see the toast feedback.
                        </p>
                        <Button onClick={showToast} className="w-full">
                            Send Notification
                        </Button>
                    </div>
                </CardContent>
                <Toaster />
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toast integrated in a card layout with notification system.',
            },
        },
    },
};

// Toast with different positions
export const DifferentPositions: Story = {
    render: () => {
        const showTopLeftToast = () => {
            toast('Top Left', { position: 'top-left' });
        };

        const showTopRightToast = () => {
            toast('Top Right', { position: 'top-right' });
        };

        const showBottomLeftToast = () => {
            toast('Bottom Left', { position: 'bottom-left' });
        };

        const showBottomRightToast = () => {
            toast('Bottom Right', { position: 'bottom-right' });
        };

        return (
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <Button onClick={showTopLeftToast} variant="outline">
                        Top Left
                    </Button>
                    <Button onClick={showTopRightToast} variant="outline">
                        Top Right
                    </Button>
                    <Button onClick={showBottomLeftToast} variant="outline">
                        Bottom Left
                    </Button>
                    <Button onClick={showBottomRightToast} variant="outline">
                        Bottom Right
                    </Button>
                </div>
                <Toaster />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Toasts appearing in different positions on the screen.',
            },
        },
    },
}; 