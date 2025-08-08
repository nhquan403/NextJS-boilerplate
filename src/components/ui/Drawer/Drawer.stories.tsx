import type { Meta, StoryObj } from '@storybook/react';
import {
    Bell,
    Calendar,
    Clock,
    Download,
    Edit,
    FileText,
    Folder,
    Heart,
    HelpCircle,
    Mail,
    MapPin,
    Phone,
    Search,
    Settings,
    Share,
    Star,
    Upload,
    User,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card } from '../Card';
import { Input } from '../Input';
import { Label } from '../Label';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from './index';

const meta: Meta<typeof Drawer> = {
    title: 'UI/Drawer',
    component: Drawer,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A drawer component for slide-out panels. Built with Vaul for smooth animations and touch gestures.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic drawer
export const Default: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button>Open Drawer</Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Edit Profile</DrawerTitle>
                        <DrawerDescription>
                            Make changes to your profile here. Click save when you're done.
                        </DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" placeholder="Enter your name" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="Enter your email" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input id="phone" type="tel" placeholder="Enter your phone" />
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full">Save Changes</Button>
                        <DrawerClose asChild>
                            <Button variant="outline" className="w-full">
                                Cancel
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
};

// Settings drawer
export const SettingsDrawer: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button variant="outline">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Settings</DrawerTitle>
                        <DrawerDescription>
                            Configure your application preferences and account settings.
                        </DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium">Account</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        <span className="text-sm">Profile</span>
                                    </div>
                                    <Badge variant="outline">Active</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4" />
                                        <span className="text-sm">Email</span>
                                    </div>
                                    <Badge variant="secondary">Verified</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Phone className="h-4 w-4" />
                                        <span className="text-sm">Phone</span>
                                    </div>
                                    <Badge variant="outline">Optional</Badge>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium">Preferences</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Bell className="h-4 w-4" />
                                        <span className="text-sm">Notifications</span>
                                    </div>
                                    <Badge variant="default">Enabled</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        <span className="text-sm">Calendar</span>
                                    </div>
                                    <Badge variant="secondary">Connected</Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full">Save Settings</Button>
                        <DrawerClose asChild>
                            <Button variant="outline" className="w-full">
                                Cancel
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Settings drawer with account and preference sections.',
            },
        },
    },
};

// File browser drawer
export const FileBrowserDrawer: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        const files = [
            { name: 'document.pdf', type: 'PDF', size: '2.3 MB', icon: FileText },
            { name: 'presentation.pptx', type: 'PowerPoint', size: '15.7 MB', icon: FileText },
            { name: 'spreadsheet.xlsx', type: 'Excel', size: '8.1 MB', icon: FileText },
            { name: 'image.jpg', type: 'Image', size: '1.2 MB', icon: FileText },
            { name: 'video.mp4', type: 'Video', size: '45.2 MB', icon: FileText },
        ];

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button variant="outline">
                        <Folder className="mr-2 h-4 w-4" />
                        Browse Files
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>File Browser</DrawerTitle>
                        <DrawerDescription>
                            Browse and manage your files and folders.
                        </DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-4">
                        <div className="flex items-center gap-2">
                            <Search className="h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search files..." className="flex-1" />
                        </div>
                        <div className="space-y-2">
                            {files.map((file) => (
                                <Card key={file.name} className="p-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <FileText className="h-5 w-5 text-muted-foreground" />
                                            <div>
                                                <p className="text-sm font-medium">{file.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {file.type} • {file.size}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Button size="sm" variant="ghost">
                                                <Download className="h-4 w-4" />
                                            </Button>
                                            <Button size="sm" variant="ghost">
                                                <Share className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full">
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Files
                        </Button>
                        <DrawerClose asChild>
                            <Button variant="outline" className="w-full">
                                Close
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'File browser drawer with search and file management.',
            },
        },
    },
};

// User profile drawer
export const UserProfileDrawer: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button variant="outline">
                        <User className="mr-2 h-4 w-4" />
                        View Profile
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                                <User className="h-8 w-8" />
                            </div>
                            <div>
                                <DrawerTitle>John Doe</DrawerTitle>
                                <DrawerDescription>john.doe@example.com</DrawerDescription>
                            </div>
                        </div>
                    </DrawerHeader>
                    <div className="p-4 space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium">Contact Information</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">john.doe@example.com</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">San Francisco, CA</span>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium">Activity</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        <span className="text-sm">Last login</span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        2 hours ago
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4" />
                                        <span className="text-sm">Member since</span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">Jan 2023</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Profile
                        </Button>
                        <DrawerClose asChild>
                            <Button variant="outline" className="w-full">
                                Close
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'User profile drawer with contact information and activity.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button
                        variant="outline"
                        className="border-purple-200 text-purple-700 hover:bg-purple-50"
                    >
                        <Heart className="mr-2 h-4 w-4" />
                        Custom Styled Drawer
                    </Button>
                </DrawerTrigger>
                <DrawerContent className="border-2 border-purple-200">
                    <DrawerHeader className="bg-purple-50">
                        <DrawerTitle className="text-purple-800">Custom Styled Drawer</DrawerTitle>
                        <DrawerDescription className="text-purple-600">
                            This drawer has custom purple styling with themed colors.
                        </DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-4">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50">
                                <Heart className="h-5 w-5 text-red-500" />
                                <div>
                                    <p className="text-sm font-medium text-purple-800">Favorites</p>
                                    <p className="text-xs text-purple-600">12 items</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50">
                                <Star className="h-5 w-5 text-yellow-500" />
                                <div>
                                    <p className="text-sm font-medium text-purple-800">Starred</p>
                                    <p className="text-xs text-purple-600">5 items</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50">
                                <Download className="h-5 w-5 text-green-500" />
                                <div>
                                    <p className="text-sm font-medium text-purple-800">Downloads</p>
                                    <p className="text-xs text-purple-600">8 items</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            <Heart className="mr-2 h-4 w-4" />
                            Save to Favorites
                        </Button>
                        <DrawerClose asChild>
                            <Button
                                variant="outline"
                                className="w-full border-purple-300 text-purple-700 hover:bg-purple-100"
                            >
                                Close
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Drawer with custom purple styling and themed content.',
            },
        },
    },
};

// Help drawer
export const HelpDrawer: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button variant="outline">
                        <HelpCircle className="mr-2 h-4 w-4" />
                        Help & Support
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Help & Support</DrawerTitle>
                        <DrawerDescription>
                            Get help and find answers to common questions.
                        </DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-4">
                        <div className="space-y-3">
                            <Card className="p-4 cursor-pointer hover:bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <Search className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <h3 className="font-medium">Search Help</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Find answers to your questions
                                        </p>
                                    </div>
                                </div>
                            </Card>
                            <Card className="p-4 cursor-pointer hover:bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <Mail className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <h3 className="font-medium">Contact Support</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Get in touch with our team
                                        </p>
                                    </div>
                                </div>
                            </Card>
                            <Card className="p-4 cursor-pointer hover:bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <FileText className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <h3 className="font-medium">Documentation</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Read our guides and tutorials
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full">
                            <Mail className="mr-2 h-4 w-4" />
                            Contact Support
                        </Button>
                        <DrawerClose asChild>
                            <Button variant="outline" className="w-full">
                                Close
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Help and support drawer with contact options.',
            },
        },
    },
};

// Notification drawer
export const NotificationDrawer: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        const notifications = [
            {
                id: 1,
                title: 'New message received',
                description: 'You have a new message from John Doe',
                time: '2 minutes ago',
                type: 'message',
            },
            {
                id: 2,
                title: 'File uploaded successfully',
                description: 'document.pdf has been uploaded to your account',
                time: '1 hour ago',
                type: 'upload',
            },
            {
                id: 3,
                title: 'Meeting reminder',
                description: 'Team meeting starts in 30 minutes',
                time: '2 hours ago',
                type: 'calendar',
            },
        ];

        return (
            <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                    <Button variant="outline" className="relative">
                        <Bell className="mr-2 h-4 w-4" />
                        Notifications
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                            3
                        </Badge>
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Notifications</DrawerTitle>
                        <DrawerDescription>You have 3 unread notifications.</DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-4">
                        <div className="space-y-3">
                            {notifications.map((notification) => (
                                <Card key={notification.id} className="p-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                                        <div className="flex-1">
                                            <h3 className="font-medium text-sm">
                                                {notification.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                {notification.description}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {notification.time}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button className="w-full">Mark All as Read</Button>
                        <DrawerClose asChild>
                            <Button variant="outline" className="w-full">
                                Close
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Notification drawer with unread count and notification list.',
            },
        },
    },
};
