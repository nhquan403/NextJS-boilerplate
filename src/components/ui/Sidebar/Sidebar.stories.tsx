import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
    Home,
    Settings,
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
    ChevronDown,
    ChevronRight,
} from 'lucide-react';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Input } from '../Input';
import { Label } from '../Label';
import { Separator } from '../Separator';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger,
} from './index';

const meta: Meta<typeof SidebarProvider> = {
    title: 'UI/Sidebar',
    component: SidebarProvider,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'A comprehensive sidebar component with collapsible functionality, mobile support, and keyboard shortcuts. Built with Radix UI primitives.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic sidebar
export const Default: Story = {
    render: () => (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <SidebarTrigger />
                    <div className="flex items-center gap-2 px-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="/avatars/01.png" alt="@user" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-muted-foreground">john@example.com</p>
                        </div>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Main</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Home">
                                    <Home />
                                    <span>Home</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Profile">
                                    <User />
                                    <span>Profile</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Settings">
                                    <Settings />
                                    <span>Settings</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                    <SidebarSeparator />
                    <SidebarGroup>
                        <SidebarGroupLabel>Files</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Documents">
                                    <Folder />
                                    <span>Documents</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Images">
                                    <Image />
                                    <span>Images</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Videos">
                                    <Video />
                                    <span>Videos</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip="Logout">
                                <LogOut />
                                <span>Logout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-6">
                    <h1 className="text-2xl font-bold">Welcome to the Sidebar Demo</h1>
                    <p className="text-muted-foreground">
                        This is the main content area. Try resizing the window or using the sidebar trigger to see the responsive behavior.
                    </p>
                </div>
            </SidebarInset>
        </SidebarProvider>
    ),
};

// Sidebar with actions
export const WithActions: Story = {
    render: () => (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <SidebarTrigger />
                    <div className="flex items-center gap-2 px-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="/avatars/01.png" alt="@user" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-muted-foreground">john@example.com</p>
                        </div>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Home" isActive>
                                    <Home />
                                    <span>Home</span>
                                </SidebarMenuButton>
                                <SidebarMenuAction tooltip="More options">
                                    <MoreHorizontal />
                                </SidebarMenuAction>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Profile">
                                    <User />
                                    <span>Profile</span>
                                </SidebarMenuButton>
                                <SidebarMenuAction tooltip="Edit profile">
                                    <Edit />
                                </SidebarMenuAction>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Settings">
                                    <Settings />
                                    <span>Settings</span>
                                </SidebarMenuButton>
                                <SidebarMenuAction tooltip="Quick settings">
                                    <Settings />
                                </SidebarMenuAction>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                    <SidebarSeparator />
                    <SidebarGroup>
                        <SidebarGroupLabel>Files</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Documents">
                                    <Folder />
                                    <span>Documents</span>
                                    <SidebarMenuBadge>12</SidebarMenuBadge>
                                </SidebarMenuButton>
                                <SidebarMenuAction tooltip="New document">
                                    <Plus />
                                </SidebarMenuAction>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Images">
                                    <Image />
                                    <span>Images</span>
                                    <SidebarMenuBadge>8</SidebarMenuBadge>
                                </SidebarMenuButton>
                                <SidebarMenuAction tooltip="Upload image">
                                    <Upload />
                                </SidebarMenuAction>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip="Logout">
                                <LogOut />
                                <span>Logout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-6">
                    <h1 className="text-2xl font-bold">Sidebar with Actions</h1>
                    <p className="text-muted-foreground">
                        This sidebar includes action buttons for each menu item.
                    </p>
                </div>
            </SidebarInset>
        </SidebarProvider>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Sidebar with action buttons for each menu item.',
            },
        },
    },
};

// Sidebar with submenu
export const WithSubmenu: Story = {
    render: () => {
        const [openItems, setOpenItems] = useState<Set<string>>(new Set(['files']));

        const toggleItem = (item: string) => {
            const newOpenItems = new Set(openItems);
            if (newOpenItems.has(item)) {
                newOpenItems.delete(item);
            } else {
                newOpenItems.add(item);
            }
            setOpenItems(newOpenItems);
        };

        return (
            <SidebarProvider>
                <Sidebar>
                    <SidebarHeader>
                        <SidebarTrigger />
                        <div className="flex items-center gap-2 px-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="/avatars/01.png" alt="@user" />
                                <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="text-sm font-medium">John Doe</p>
                                <p className="text-xs text-muted-foreground">john@example.com</p>
                            </div>
                        </div>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel>Main</SidebarGroupLabel>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton tooltip="Home" isActive>
                                        <Home />
                                        <span>Home</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton tooltip="Profile">
                                        <User />
                                        <span>Profile</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroup>
                        <SidebarSeparator />
                        <SidebarGroup>
                            <SidebarGroupLabel>Files</SidebarGroupLabel>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton
                                        tooltip="Files"
                                        onClick={() => toggleItem('files')}
                                    >
                                        <Folder />
                                        <span>Files</span>
                                        {openItems.has('files') ? <ChevronDown /> : <ChevronRight />}
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                {openItems.has('files') && (
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuSubButton>
                                                <FileText />
                                                <span>Documents</span>
                                            </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuSubButton>
                                                <Image />
                                                <span>Images</span>
                                            </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuSubButton>
                                                <Video />
                                                <span>Videos</span>
                                            </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                )}
                            </SidebarMenu>
                        </SidebarGroup>
                    </SidebarContent>
                    <SidebarFooter>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Logout">
                                    <LogOut />
                                    <span>Logout</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>
                <SidebarInset>
                    <div className="p-6">
                        <h1 className="text-2xl font-bold">Sidebar with Submenu</h1>
                        <p className="text-muted-foreground">
                            This sidebar includes expandable submenus.
                        </p>
                    </div>
                </SidebarInset>
            </SidebarProvider>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Sidebar with expandable submenus.',
            },
        },
    },
};

// Sidebar with search
export const WithSearch: Story = {
    render: () => (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <SidebarTrigger />
                    <SidebarInput placeholder="Search..." />
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Quick Access</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Home" isActive>
                                    <Home />
                                    <span>Home</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Profile">
                                    <User />
                                    <span>Profile</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Settings">
                                    <Settings />
                                    <span>Settings</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                    <SidebarSeparator />
                    <SidebarGroup>
                        <SidebarGroupLabel>Recent Files</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Document 1">
                                    <FileText />
                                    <span>document.pdf</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Image 1">
                                    <Image />
                                    <span>image.jpg</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Video 1">
                                    <Video />
                                    <span>video.mp4</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip="Logout">
                                <LogOut />
                                <span>Logout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-6">
                    <h1 className="text-2xl font-bold">Sidebar with Search</h1>
                    <p className="text-muted-foreground">
                        This sidebar includes a search input in the header.
                    </p>
                </div>
            </SidebarInset>
        </SidebarProvider>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Sidebar with search functionality in the header.',
            },
        },
    },
};

// Floating sidebar
export const Floating: Story = {
    render: () => (
        <SidebarProvider>
            <Sidebar variant="floating">
                <SidebarHeader>
                    <SidebarTrigger />
                    <div className="flex items-center gap-2 px-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="/avatars/01.png" alt="@user" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-muted-foreground">john@example.com</p>
                        </div>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Main</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Home" isActive>
                                    <Home />
                                    <span>Home</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Profile">
                                    <User />
                                    <span>Profile</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Settings">
                                    <Settings />
                                    <span>Settings</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip="Logout">
                                <LogOut />
                                <span>Logout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-6">
                    <h1 className="text-2xl font-bold">Floating Sidebar</h1>
                    <p className="text-muted-foreground">
                        This sidebar has a floating appearance with rounded corners and shadow.
                    </p>
                </div>
            </SidebarInset>
        </SidebarProvider>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Floating sidebar with rounded corners and shadow.',
            },
        },
    },
};

// Inset sidebar
export const Inset: Story = {
    render: () => (
        <SidebarProvider>
            <Sidebar variant="inset">
                <SidebarHeader>
                    <SidebarTrigger />
                    <div className="flex items-center gap-2 px-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="/avatars/01.png" alt="@user" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-muted-foreground">john@example.com</p>
                        </div>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Main</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Home" isActive>
                                    <Home />
                                    <span>Home</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Profile">
                                    <User />
                                    <span>Profile</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton tooltip="Settings">
                                    <Settings />
                                    <span>Settings</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip="Logout">
                                <LogOut />
                                <span>Logout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-6">
                    <h1 className="text-2xl font-bold">Inset Sidebar</h1>
                    <p className="text-muted-foreground">
                        This sidebar has an inset appearance with rounded corners on the main content.
                    </p>
                </div>
            </SidebarInset>
        </SidebarProvider>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Inset sidebar with rounded corners on the main content.',
            },
        },
    },
}; 