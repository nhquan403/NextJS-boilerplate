import type { Meta, StoryObj } from '@storybook/react';
import {
    Award,
    Bell,
    Calendar,
    Clock,
    Download,
    FileText,
    Globe,
    Heart,
    MapPin,
    Settings,
    Share,
    Star,
    User,
    Zap,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './index';

const meta: Meta<typeof HoverCard> = {
    title: 'UI/HoverCard',
    component: HoverCard,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A hover card component for displaying additional information on hover. Built with Radix UI HoverCard primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// User profile hover card
export const UserProfile: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal">
                    @john_doe
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="flex justify-between space-x-4">
                    <Avatar>
                        <AvatarImage src="/avatars/01.png" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                        <h4 className="text-sm font-semibold">John Doe</h4>
                        <p className="text-sm text-muted-foreground">
                            Software Engineer at TechCorp
                        </p>
                        <div className="flex items-center pt-2">
                            <Calendar className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">
                                Joined December 2021
                            </span>
                        </div>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
};

// File hover card
export const FileHoverCard: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal">
                    document.pdf
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="flex justify-between space-x-4">
                    <div className="space-y-1">
                        <h4 className="text-sm font-semibold">document.pdf</h4>
                        <p className="text-sm text-muted-foreground">PDF Document • 2.3 MB</p>
                        <div className="flex items-center pt-2">
                            <Clock className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">
                                Modified 2 hours ago
                            </span>
                        </div>
                        <div className="flex items-center pt-2">
                            <User className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">
                                Created by John Doe
                            </span>
                        </div>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'File hover card with metadata and creator information.',
            },
        },
    },
};

// Company hover card
export const CompanyHoverCard: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal">
                    TechCorp
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="flex justify-between space-x-4">
                    <div className="space-y-1">
                        <h4 className="text-sm font-semibold">TechCorp</h4>
                        <p className="text-sm text-muted-foreground">Technology • 500+ employees</p>
                        <div className="flex items-center pt-2">
                            <Globe className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">techcorp.com</span>
                        </div>
                        <div className="flex items-center pt-2">
                            <MapPin className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">San Francisco, CA</span>
                        </div>
                        <div className="flex items-center pt-2">
                            <Award className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">Founded 2018</span>
                        </div>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Company hover card with business information.',
            },
        },
    },
};

// Project hover card
export const ProjectHoverCard: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal">
                    Project Alpha
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="flex justify-between space-x-4">
                    <div className="space-y-1">
                        <h4 className="text-sm font-semibold">Project Alpha</h4>
                        <p className="text-sm text-muted-foreground">
                            A revolutionary web application
                        </p>
                        <div className="flex items-center pt-2">
                            <Calendar className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">
                                Due: March 15, 2024
                            </span>
                        </div>
                        <div className="flex items-center pt-2">
                            <User className="mr-2 h-4 w-4 opacity-70" />
                            <span className="text-xs text-muted-foreground">12 team members</span>
                        </div>
                        <div className="flex items-center pt-2">
                            <Badge variant="secondary" className="text-xs">
                                In Progress
                            </Badge>
                        </div>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Project hover card with team and deadline information.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal text-purple-600">
                    Custom Styled
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80 border-2 border-purple-200 bg-purple-50">
                <div className="flex justify-between space-x-4">
                    <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-purple-800">Custom Card</h4>
                        <p className="text-sm text-purple-600">
                            This hover card has custom purple styling
                        </p>
                        <div className="flex items-center pt-2">
                            <Heart className="mr-2 h-4 w-4 text-red-500" />
                            <span className="text-xs text-purple-600">Favorited by 42 users</span>
                        </div>
                        <div className="flex items-center pt-2">
                            <Star className="mr-2 h-4 w-4 text-yellow-500" />
                            <span className="text-xs text-purple-600">Rated 4.8/5 stars</span>
                        </div>
                        <div className="flex items-center pt-2">
                            <Zap className="mr-2 h-4 w-4 text-blue-500" />
                            <span className="text-xs text-purple-600">Featured project</span>
                        </div>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Hover card with custom purple styling and themed content.',
            },
        },
    },
};

// Notification hover card
export const NotificationHoverCard: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="space-y-3">
                    <h4 className="text-sm font-semibold">Recent Notifications</h4>
                    <div className="space-y-2">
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
                                    document.pdf has been uploaded
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">1 hour ago</p>
                            </div>
                        </div>
                    </div>
                    <div className="pt-2">
                        <Button size="sm" className="w-full">
                            View All
                        </Button>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Notification hover card with recent notifications list.',
            },
        },
    },
};

// Settings hover card
export const SettingsHoverCard: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Button variant="link" className="p-0 h-auto font-normal">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="space-y-3">
                    <h4 className="text-sm font-semibold">Quick Settings</h4>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Notifications</span>
                            <Badge variant="default">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Dark Mode</span>
                            <Badge variant="outline">System</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Auto-save</span>
                            <Badge variant="secondary">Enabled</Badge>
                        </div>
                    </div>
                    <div className="pt-2">
                        <Button size="sm" variant="outline" className="w-full">
                            Open Settings
                        </Button>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Settings hover card with quick settings overview.',
            },
        },
    },
};

// Card with hover card
export const CardWithHoverCard: Story = {
    render: () => (
        <HoverCard>
            <HoverCardTrigger asChild>
                <Card className="w-64 cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Document.pdf
                        </CardTitle>
                        <CardDescription>Last modified 2 hours ago</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <Badge variant="outline">PDF</Badge>
                            <span className="text-sm text-muted-foreground">2.3 MB</span>
                        </div>
                    </CardContent>
                </Card>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
                <div className="space-y-3">
                    <h4 className="text-sm font-semibold">Document Details</h4>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Type</span>
                            <span className="text-sm text-muted-foreground">PDF Document</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Size</span>
                            <span className="text-sm text-muted-foreground">2.3 MB</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Created</span>
                            <span className="text-sm text-muted-foreground">Jan 15, 2024</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Modified</span>
                            <span className="text-sm text-muted-foreground">2 hours ago</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Owner</span>
                            <span className="text-sm text-muted-foreground">John Doe</span>
                        </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                        <Button size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Download
                        </Button>
                        <Button size="sm" variant="outline">
                            <Share className="mr-2 h-4 w-4" />
                            Share
                        </Button>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Card component with hover card showing detailed information.',
            },
        },
    },
};
