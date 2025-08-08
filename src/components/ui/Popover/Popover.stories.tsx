import type { Meta, StoryObj } from '@storybook/react';
import {
    AlertCircle,
    Bell,
    CheckCircle,
    Clock,
    Download,
    Edit,
    Heart,
    HelpCircle,
    LogOut,
    Mail,
    MapPin,
    Phone,
    Share,
    Star,
    X,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Input } from '../Input';
import { Label } from '../Label';
import { Popover, PopoverContent, PopoverTrigger } from './index';

const meta: Meta<typeof Popover> = {
    title: 'UI/Popover',
    component: Popover,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A popover component for displaying additional content in a floating panel. Built with Radix UI Popover primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic popover
export const Default: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">Open Popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Dimensions</h4>
                        <p className="text-sm text-muted-foreground">
                            Set the dimensions for the layer.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="width">Width</Label>
                            <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="maxWidth">Max. width</Label>
                            <Input id="maxWidth" defaultValue="300px" className="col-span-2 h-8" />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="height">Height</Label>
                            <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="maxHeight">Max. height</Label>
                            <Input id="maxHeight" defaultValue="none" className="col-span-2 h-8" />
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
};

// User profile popover
export const UserProfile: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="/avatars/01.png" alt="@user" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">John Doe</h4>
                        <p className="text-sm text-muted-foreground">
                            Software Engineer at TechCorp
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            <span className="text-sm">john.doe@example.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span className="text-sm">+1 (555) 123-4567</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">San Francisco, CA</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Profile
                        </Button>
                        <Button size="sm" variant="outline">
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
    parameters: {
        docs: {
            description: {
                story: 'User profile popover with contact information and actions.',
            },
        },
    },
};

// Settings popover
export const Settings: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">Settings</Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Quick Settings</h4>
                        <p className="text-sm text-muted-foreground">
                            Configure your application preferences.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Notifications</span>
                            <Badge variant="default">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Dark Mode</span>
                            <Badge variant="neutral">System</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Auto-save</span>
                            <Badge variant="success">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Location</span>
                            <Badge variant="error">Disabled</Badge>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                            Open Settings
                        </Button>
                        <Button size="sm" variant="outline">
                            <HelpCircle className="mr-2 h-4 w-4" />
                            Help
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Settings popover with quick configuration options.',
            },
        },
    },
};

// Calendar popover
export const Calendar: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                    Pick a date
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <div className="grid gap-4 p-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Select Date</h4>
                        <p className="text-sm text-muted-foreground">
                            Choose a date for your appointment.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="grid grid-cols-7 gap-1">
                            {Array.from({ length: 31 }, (_, i) => (
                                <Button
                                    key={i + 1}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0"
                                >
                                    {i + 1}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Confirm
                        </Button>
                        <Button size="sm" variant="outline">
                            <X className="mr-2 h-4 w-4" />
                            Cancel
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Calendar popover for date selection.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className="border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                    <Heart className="mr-2 h-4 w-4" />
                    Custom Styled
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 border-2 border-purple-200 bg-purple-50">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none text-purple-800">Custom Popover</h4>
                        <p className="text-sm text-purple-600">
                            This popover has custom purple styling.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="flex items-center gap-2 p-2 rounded bg-purple-100">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="text-sm text-purple-800">Favorited by 42 users</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded bg-purple-100">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm text-purple-800">Rated 4.8/5 stars</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded bg-purple-100">
                            <Download className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-purple-800">Downloaded 1.2k times</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1 bg-purple-600 hover:bg-purple-700">
                            <Heart className="mr-2 h-4 w-4" />
                            Add to Favorites
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            className="border-purple-300 text-purple-700 hover:bg-purple-100"
                        >
                            <Share className="mr-2 h-4 w-4" />
                            Share
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Popover with custom purple styling and themed content.',
            },
        },
    },
};

// Notification popover
export const Notification: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" className="relative">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                        3
                    </Badge>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Recent Notifications</h4>
                        <p className="text-sm text-muted-foreground">
                            You have 3 unread notifications.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                            <div className="flex-1">
                                <p className="text-sm font-medium">New message received</p>
                                <p className="text-xs text-muted-foreground">
                                    You have a new message from John Doe
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">2 minutes ago</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                            <div className="flex-1">
                                <p className="text-sm font-medium">File uploaded successfully</p>
                                <p className="text-xs text-muted-foreground">
                                    document.pdf has been uploaded to your account
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">1 hour ago</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2" />
                            <div className="flex-1">
                                <p className="text-sm font-medium">Meeting reminder</p>
                                <p className="text-xs text-muted-foreground">
                                    Team meeting starts in 30 minutes
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                            <Bell className="mr-2 h-4 w-4" />
                            View All
                        </Button>
                        <Button size="sm" variant="outline">
                            Settings
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Notification popover with unread count and notification list.',
            },
        },
    },
};

// Info popover
export const Info: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="sm"></Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Information</h4>
                        <p className="text-sm text-muted-foreground">
                            This is an informational popover that provides additional context or
                            help.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">Feature is available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm">Beta version</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-blue-500" />
                            <span className="text-sm">Updated 2 hours ago</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                            <HelpCircle className="mr-2 h-4 w-4" />
                            Learn More
                        </Button>
                        <Button size="sm" variant="outline">
                            <X className="mr-2 h-4 w-4" />
                            Dismiss
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Info popover with helpful information and status indicators.',
            },
        },
    },
};
