import type { Meta, StoryObj } from '@storybook/react';
import {
    Bell,
    Calendar,
    ChevronDown,
    Copy,
    Download,
    Edit,
    FileText,
    Folder,
    Heart,
    HelpCircle,
    LogOut,
    Mail,
    MapPin,
    MoreHorizontal,
    Phone,
    Plus,
    Settings,
    Share,
    Star,
    Trash2,
    User,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Badge } from '../Badge';
import { Button } from '../Button';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from './index';

const meta: Meta<typeof DropdownMenu> = {
    title: 'UI/DropdownMenu',
    component: DropdownMenu,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A dropdown menu component for displaying a list of actions. Built with Radix UI DropdownMenu primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic dropdown menu
export const Default: Story = {
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Mail className="mr-2 h-4 w-4" />
                    <span>Messages</span>
                    <DropdownMenuShortcut>⌘M</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
};

// User profile dropdown
export const UserProfileDropdown: Story = {
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="/avatars/01.png" alt="@user" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">John Doe</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            john.doe@example.com
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Mail className="mr-2 h-4 w-4" />
                    <span>Messages</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'User profile dropdown with avatar and account information.',
            },
        },
    },
};

// File actions dropdown
export const FileActionsDropdown: Story = {
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Actions
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>File Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy</span>
                    <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Download className="mr-2 h-4 w-4" />
                    <span>Download</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Share className="mr-2 h-4 w-4" />
                        <span>Share</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            <span>Email</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Phone className="mr-2 h-4 w-4" />
                            <span>Message</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <MapPin className="mr-2 h-4 w-4" />
                            <span>Location</span>
                        </DropdownMenuItem>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'File actions dropdown with sub-menu for sharing options.',
            },
        },
    },
};

// Settings dropdown with checkboxes
export const SettingsDropdown: Story = {
    render: () => {
        const [showGrid, setShowGrid] = useState(true);
        const [showRulers, setShowRulers] = useState(false);
        const [showGuides, setShowGuides] = useState(true);

        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>View Options</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
                        Show Grid
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
                        Show Rulers
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem checked={showGuides} onCheckedChange={setShowGuides}>
                        Show Guides
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Preferences</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Settings dropdown with checkbox items for view options.',
            },
        },
    },
};

// Theme dropdown with radio buttons
export const ThemeDropdown: Story = {
    render: () => {
        const [theme, setTheme] = useState('light');

        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <Settings className="mr-2 h-4 w-4" />
                        Theme
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>Theme</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                        <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Customize</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Theme dropdown with radio buttons for theme selection.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className="border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                    <Heart className="mr-2 h-4 w-4" />
                    Custom Styled
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 border-2 border-purple-200 bg-purple-50">
                <DropdownMenuLabel className="text-purple-800">Custom Menu</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-purple-200" />
                <DropdownMenuItem className="hover:bg-purple-100">
                    <Heart className="mr-2 h-4 w-4 text-red-500" />
                    <span>Add to Favorites</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-purple-100">
                    <Star className="mr-2 h-4 w-4 text-yellow-500" />
                    <span>Star</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-purple-100">
                    <Download className="mr-2 h-4 w-4 text-green-500" />
                    <span>Download</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-purple-200" />
                <DropdownMenuItem className="hover:bg-purple-100">
                    <Share className="mr-2 h-4 w-4 text-blue-500" />
                    <span>Share</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Dropdown menu with custom purple styling and colored icons.',
            },
        },
    },
};

// Notification dropdown
export const NotificationDropdown: Story = {
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="relative">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                        3
                    </Badge>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem>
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
                    </DropdownMenuItem>
                    <DropdownMenuItem>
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
                    </DropdownMenuItem>
                    <DropdownMenuItem>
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
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <Bell className="mr-2 h-4 w-4" />
                    <span>View All</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Notification Settings</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Notification dropdown with detailed notification items.',
            },
        },
    },
};

// Action button dropdown
export const ActionButtonDropdown: Story = {
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Create New</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Document</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Folder className="mr-2 h-4 w-4" />
                    <span>Folder</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>Event</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Share className="mr-2 h-4 w-4" />
                        <span>Share</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            <span>Email</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Phone className="mr-2 h-4 w-4" />
                            <span>Message</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <MapPin className="mr-2 h-4 w-4" />
                            <span>Location</span>
                        </DropdownMenuItem>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Help</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Action button dropdown with create options and sub-menu.',
            },
        },
    },
};
