import type { Meta, StoryObj } from '@storybook/react';
import { AlertTriangle, LogOut, Settings, Trash2, User } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from './index';

const meta: Meta<typeof AlertDialog> = {
    title: 'UI/AlertDialog',
    component: AlertDialog,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A modal dialog that interrupts the user workflow to get confirmation. Built with Radix UI AlertDialog primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic alert dialog
export const Default: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline">Open Alert Dialog</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account and
                        remove your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
};

// Delete confirmation
export const DeleteConfirmation: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Account
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <AlertDialogTitle>Delete Account</AlertDialogTitle>
                    </div>
                    <AlertDialogDescription>
                        Are you sure you want to delete your account? This action cannot be undone
                        and will permanently remove all your data, including:
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                        <span>All your posts and comments</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                        <span>Your profile and settings</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                        <span>All associated data</span>
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Delete Account
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Delete confirmation dialog with destructive styling and detailed information.',
            },
        },
    },
};

// Logout confirmation
export const LogoutConfirmation: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Logout</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to logout? Any unsaved changes will be lost.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Stay Logged In</AlertDialogCancel>
                    <AlertDialogAction>Logout</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Simple logout confirmation dialog.',
            },
        },
    },
};

// Settings reset
export const SettingsReset: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Reset Settings
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Reset Settings</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will reset all your settings to their default values. This action
                        cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm">Theme</span>
                        <Badge variant="secondary">Will be reset</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm">Notifications</span>
                        <Badge variant="secondary">Will be reset</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm">Privacy</span>
                        <Badge variant="secondary">Will be reset</Badge>
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Reset Settings</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Settings reset dialog with detailed information about what will be reset.',
            },
        },
    },
};

// User profile deletion
export const UserProfileDeletion: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                    <User className="h-4 w-4 mr-2" />
                    Delete Profile
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                            <User className="h-6 w-6" />
                        </div>
                        <div>
                            <AlertDialogTitle>Delete Profile</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will permanently delete your profile and all associated data.
                            </AlertDialogDescription>
                        </div>
                    </div>
                </AlertDialogHeader>
                <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                        <strong>What will be deleted:</strong>
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                            <span>Profile information</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                            <span>Account settings</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                            <span>Activity history</span>
                        </div>
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Keep Profile</AlertDialogCancel>
                    <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Delete Profile
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'User profile deletion dialog with avatar and detailed information.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline">Custom Styled Dialog</Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-purple-800">
                        Custom Styled Dialog
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-purple-600">
                        This dialog has custom purple styling with gradient background and colored
                        text.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel className="border-purple-300 text-purple-700 hover:bg-purple-100">
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction className="bg-purple-600 text-white hover:bg-purple-700">
                        Confirm
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Alert dialog with custom purple styling and gradient background.',
            },
        },
    },
};

// Warning dialog
export const WarningDialog: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline">Show Warning</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        <AlertDialogTitle>Warning</AlertDialogTitle>
                    </div>
                    <AlertDialogDescription>
                        You are about to perform an action that may have unintended consequences.
                        Please review your selection before proceeding.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                    <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                        <div className="text-sm text-yellow-800">
                            <strong>Important:</strong> This action will affect multiple items and
                            cannot be easily undone.
                        </div>
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-yellow-600 text-white hover:bg-yellow-700">
                        Proceed Anyway
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Warning dialog with yellow styling and caution message.',
            },
        },
    },
};

// Success confirmation
export const SuccessConfirmation: Story = {
    render: () => (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline">Complete Action</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-green-600 rounded-full" />
                        </div>
                        <AlertDialogTitle>Action Completed</AlertDialogTitle>
                    </div>
                    <AlertDialogDescription>
                        Your action has been completed successfully. You can now proceed with the
                        next steps.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="bg-green-50 border border-green-200 rounded-md p-3">
                    <div className="text-sm text-green-800">
                        <strong>Success:</strong> All changes have been saved and applied
                        successfully.
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Close</AlertDialogCancel>
                    <AlertDialogAction className="bg-green-600 text-white hover:bg-green-700">
                        Continue
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Success confirmation dialog with green styling and positive messaging.',
            },
        },
    },
};
