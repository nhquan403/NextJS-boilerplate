import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
    Settings as SettingsIcon,
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Clock,
    Star,
    Heart,
    Download,
    Upload,
    Edit,
    Trash2,
    Copy,
    Share,
    Search,
    Bell,
    HelpCircle,
    LogOut,
    Plus,
    Save,
    X,
    Menu,
    FileText,
    Folder,
    Image,
    Video,
    Music,
    MoreHorizontal,
} from 'lucide-react';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Input } from '../Input';
import { Label } from '../Label';
import { Separator } from '../Separator';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from './index';

const meta: Meta<typeof Sheet> = {
    title: 'UI/Sheet',
    component: Sheet,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A sheet component for displaying content in a side panel. Built with Radix UI Dialog primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic sheet
export const Default: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">Open Sheet</Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Edit profile</SheetTitle>
                    <SheetDescription>
                        Make changes to your profile here. Click save when you're done.
                    </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" value="Pedro Duarte" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right">
                            Username
                        </Label>
                        <Input id="username" value="@peduarte" className="col-span-3" />
                    </div>
                </div>
                <SheetFooter>
                    <SheetClose asChild>
                        <Button type="submit">Save changes</Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    ),
};

// User profile sheet
export const UserProfile: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="/avatars/01.png" alt="@user" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>User Profile</SheetTitle>
                    <SheetDescription>
                        View and edit your profile information.
                    </SheetDescription>
                </SheetHeader>
                <div className="space-y-6 py-4">
                    <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src="/avatars/01.png" alt="@user" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="text-lg font-semibold">John Doe</h3>
                            <p className="text-sm text-muted-foreground">Software Engineer</p>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">john.doe@example.com</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">+1 (555) 123-4567</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">San Francisco, CA</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">Joined December 2021</span>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                        <Button className="w-full">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Profile
                        </Button>
                        <Button variant="outline" className="w-full">
                            <SettingsIcon className="mr-2 h-4 w-4" />
                            Settings
                        </Button>
                        <Button variant="outline" className="w-full">
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    ),
    parameters: {
        docs: {
            description: {
                story: 'User profile sheet with avatar and contact information.',
            },
        },
    },
};

// Settings sheet
export const SettingsSheet: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <SettingsIcon className="mr-2 h-4 w-4" />
                    Settings
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Settings</SheetTitle>
                    <SheetDescription>
                        Configure your application preferences.
                    </SheetDescription>
                </SheetHeader>
                <div className="space-y-6 py-4">
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Notifications</h4>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Email notifications</span>
                                <Badge variant="default">Enabled</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Push notifications</span>
                                <Badge variant="outline">Disabled</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">SMS notifications</span>
                                <Badge variant="outline">Disabled</Badge>
                            </div>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Appearance</h4>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Dark mode</span>
                                <Badge variant="secondary">System</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Compact mode</span>
                                <Badge variant="outline">Disabled</Badge>
                            </div>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Privacy</h4>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Profile visibility</span>
                                <Badge variant="default">Public</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Location sharing</span>
                                <Badge variant="outline">Disabled</Badge>
                            </div>
                        </div>
                    </div>
                </div>
                <SheetFooter>
                    <Button className="w-full">
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Settings sheet with various configuration options.',
            },
        },
    },
};

// File browser sheet
export const FileBrowser: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <Folder className="mr-2 h-4 w-4" />
                    File Browser
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>File Browser</SheetTitle>
                    <SheetDescription>
                        Browse and manage your files.
                    </SheetDescription>
                </SheetHeader>
                <div className="space-y-4 py-4">
                    <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                            <Plus className="mr-2 h-4 w-4" />
                            New Folder
                        </Button>
                        <Button size="sm" variant="outline">
                            <Upload className="mr-2 h-4 w-4" />
                            Upload
                        </Button>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                        {[
                            { name: 'Documents', type: 'folder', icon: Folder },
                            { name: 'Images', type: 'folder', icon: Folder },
                            { name: 'Videos', type: 'folder', icon: Folder },
                            { name: 'document.pdf', type: 'file', icon: FileText },
                            { name: 'presentation.pptx', type: 'file', icon: FileText },
                            { name: 'image.jpg', type: 'file', icon: Image },
                            { name: 'video.mp4', type: 'file', icon: Video },
                            { name: 'music.mp3', type: 'file', icon: Music },
                        ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                                <item.icon className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm flex-1">{item.name}</span>
                                <Button size="sm" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    ),
    parameters: {
        docs: {
            description: {
                story: 'File browser sheet with folder and file management.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
                    <Heart className="mr-2 h-4 w-4" />
                    Custom Styled
                </Button>
            </SheetTrigger>
            <SheetContent className="border-l-purple-200 bg-purple-50">
                <SheetHeader>
                    <SheetTitle className="text-purple-800">Custom Sheet</SheetTitle>
                    <SheetDescription className="text-purple-600">
                        This sheet has custom purple styling.
                    </SheetDescription>
                </SheetHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2 p-3 rounded-lg bg-purple-100">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="text-sm text-purple-800">Favorited by 42 users</span>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg bg-purple-100">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm text-purple-800">Rated 4.8/5 stars</span>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg bg-purple-100">
                            <Download className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-purple-800">Downloaded 1.2k times</span>
                        </div>
                    </div>
                </div>
                <SheetFooter>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                        <Heart className="mr-2 h-4 w-4" />
                        Add to Favorites
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Sheet with custom purple styling and themed content.',
            },
        },
    },
};

// Left side sheet
export const LeftSide: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <Menu className="mr-2 h-4 w-4" />
                    Left Side
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <SheetHeader>
                    <SheetTitle>Navigation</SheetTitle>
                    <SheetDescription>
                        Main navigation menu.
                    </SheetDescription>
                </SheetHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                            <User className="h-4 w-4" />
                            <span className="text-sm">Profile</span>
                        </div>
                        <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                            <SettingsIcon className="h-4 w-4" />
                            <span className="text-sm">Settings</span>
                        </div>
                        <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                            <Bell className="h-4 w-4" />
                            <span className="text-sm">Notifications</span>
                        </div>
                        <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                            <HelpCircle className="h-4 w-4" />
                            <span className="text-sm">Help</span>
                        </div>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                        <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                            <LogOut className="h-4 w-4" />
                            <span className="text-sm">Logout</span>
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Sheet that opens from the left side with navigation menu.',
            },
        },
    },
};

// Bottom sheet
export const BottomSheet: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Bottom Sheet
                </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[400px]">
                <SheetHeader>
                    <SheetTitle>Quick Actions</SheetTitle>
                    <SheetDescription>
                        Choose an action to perform.
                    </SheetDescription>
                </SheetHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                    <Button className="h-20 flex-col space-y-2">
                        <Plus className="h-6 w-6" />
                        <span className="text-sm">New Item</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col space-y-2">
                        <Upload className="h-6 w-6" />
                        <span className="text-sm">Upload</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col space-y-2">
                        <Share className="h-6 w-6" />
                        <span className="text-sm">Share</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col space-y-2">
                        <Download className="h-6 w-6" />
                        <span className="text-sm">Download</span>
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Sheet that opens from the bottom with quick action buttons.',
            },
        },
    },
}; 