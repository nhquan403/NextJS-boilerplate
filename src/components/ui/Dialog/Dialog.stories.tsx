import type { Meta, StoryObj } from '@storybook/react';
import { Mail, Settings, Trash2, User } from 'lucide-react';
import { Button } from '../Button';
import { Input } from '../Input';
import { Label } from '../Label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from './index';

const meta: Meta<typeof Dialog> = {
    title: 'UI/Dialog',
    component: Dialog,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A modal dialog component for displaying important content and interactions. Built with Radix UI Dialog primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        open: {
            control: { type: 'boolean' },
            description: 'Whether the dialog is open',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic dialog
export const Default: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right">
                            Username
                        </Label>
                        <Input id="username" defaultValue="@peduarte" className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

// Confirmation dialog
export const ConfirmationDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Account
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Are you absolutely sure?</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. This will permanently delete your account and
                        remove your data from our servers.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button variant="destructive">Delete Account</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A confirmation dialog for destructive actions with clear warning message.',
            },
        },
    },
};

// Settings dialog
export const SettingsDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Account Settings</DialogTitle>
                    <DialogDescription>
                        Manage your account preferences and security settings.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="Enter your password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notifications">Email Notifications</Label>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="notifications" className="rounded" />
                            <Label htmlFor="notifications">Receive email updates</Label>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A settings dialog with form inputs and checkboxes.',
            },
        },
    },
};

// User profile dialog
export const UserProfileDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm">
                    <User className="mr-2 h-4 w-4" />
                    View Profile
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>User Profile</DialogTitle>
                    <DialogDescription>View and edit your profile information.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-medium">John Doe</h4>
                            <p className="text-sm text-muted-foreground">Software Engineer</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <textarea
                            id="bio"
                            className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Tell us about yourself..."
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Save Profile</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A user profile dialog with avatar, information, and bio editing.',
            },
        },
    },
};

// Alert dialog
export const AlertDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">Show Alert</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Important Notice</DialogTitle>
                    <DialogDescription>
                        This is an important message that requires your attention. Please read
                        carefully before proceeding.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <p className="text-sm text-muted-foreground">
                        Your session will expire in 5 minutes. Please save your work before
                        continuing.
                    </p>
                </div>
                <DialogFooter>
                    <Button>Got it</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'An alert dialog for displaying important information to users.',
            },
        },
    },
};

// Form dialog
export const FormDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Us
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Contact Form</DialogTitle>
                    <DialogDescription>
                        Send us a message and we'll get back to you as soon as possible.
                    </DialogDescription>
                </DialogHeader>
                <form className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">
                            Email
                        </Label>
                        <Input id="email" type="email" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="message" className="text-right">
                            Message
                        </Label>
                        <textarea
                            id="message"
                            className="col-span-3 min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Enter your message..."
                        />
                    </div>
                </form>
                <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button type="submit">Send Message</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A contact form dialog with multiple input fields and textarea.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600">
                    Custom Dialog
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                <DialogHeader>
                    <DialogTitle className="text-purple-900">Custom Styled Dialog</DialogTitle>
                    <DialogDescription className="text-purple-700">
                        This dialog has custom styling with gradients and colors.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <p className="text-sm text-purple-700">
                        This is an example of a dialog with custom styling applied.
                    </p>
                </div>
                <DialogFooter>
                    <Button
                        variant="outline"
                        className="border-purple-300 text-purple-700 hover:bg-purple-100"
                    >
                        Cancel
                    </Button>
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600">
                        Confirm
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A dialog with custom styling using Tailwind CSS classes.',
            },
        },
    },
};
