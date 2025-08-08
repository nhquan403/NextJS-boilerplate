import type { Meta, StoryObj } from '@storybook/react';
import {
    Calendar,
    Copy,
    Cut,
    Download,
    Edit,
    FileText,
    Heart,
    Mail,
    MapPin,
    Paste,
    Phone,
    Search,
    Settings,
    Share,
    Star,
    Trash2,
    User,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../Badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
} from './index';

const meta: Meta<typeof ContextMenu> = {
    title: 'UI/ContextMenu',
    component: ContextMenu,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A context menu component for right-click interactions. Built with Radix UI ContextMenu primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic context menu
export const Default: Story = {
    render: () => (
        <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed border-muted-foreground/25">
                Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
                <ContextMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy</span>
                    <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Paste className="mr-2 h-4 w-4" />
                    <span>Paste</span>
                    <ContextMenuShortcut>⌘V</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    ),
};

// File context menu
export const FileContextMenu: Story = {
    render: () => (
        <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed border-muted-foreground/25">
                <div className="text-center">
                    <FileText className="mx-auto h-8 w-8 mb-2" />
                    <p>Right click on file</p>
                </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
                <ContextMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy</span>
                    <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Cut className="mr-2 h-4 w-4" />
                    <span>Cut</span>
                    <ContextMenuShortcut>⌘X</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuSub>
                    <ContextMenuSubTrigger>
                        <Share className="mr-2 h-4 w-4" />
                        <span>Share</span>
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent className="w-48">
                        <ContextMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            <span>Email</span>
                        </ContextMenuItem>
                        <ContextMenuItem>
                            <Phone className="mr-2 h-4 w-4" />
                            <span>Message</span>
                        </ContextMenuItem>
                        <ContextMenuItem>
                            <MapPin className="mr-2 h-4 w-4" />
                            <span>Location</span>
                        </ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'File context menu with sub-menu for sharing options.',
            },
        },
    },
};

// User profile context menu
export const UserProfileContextMenu: Story = {
    render: () => (
        <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed border-muted-foreground/25">
                <div className="text-center">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-2">
                        <User className="h-6 w-6" />
                    </div>
                    <p>Right click on user</p>
                </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
                <ContextMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>View Profile</span>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Mail className="mr-2 h-4 w-4" />
                    <span>Send Message</span>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Phone className="mr-2 h-4 w-4" />
                    <span>Call</span>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuSub>
                    <ContextMenuSubTrigger>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>More Options</span>
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent className="w-48">
                        <ContextMenuItem>
                            <Star className="mr-2 h-4 w-4" />
                            <span>Add to Favorites</span>
                        </ContextMenuItem>
                        <ContextMenuItem>
                            <Heart className="mr-2 h-4 w-4" />
                            <span>Follow</span>
                        </ContextMenuItem>
                        <ContextMenuItem>
                            <Calendar className="mr-2 h-4 w-4" />
                            <span>Schedule Meeting</span>
                        </ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Block User</span>
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'User profile context menu with multiple sub-menus and actions.',
            },
        },
    },
};

// Context menu with checkboxes
export const WithCheckboxes: Story = {
    render: () => {
        const [showGrid, setShowGrid] = useState(true);
        const [showRulers, setShowRulers] = useState(false);
        const [showGuides, setShowGuides] = useState(true);

        return (
            <ContextMenu>
                <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed border-muted-foreground/25">
                    <div className="text-center">
                        <Search className="mx-auto h-8 w-8 mb-2" />
                        <p>Right click for view options</p>
                    </div>
                </ContextMenuTrigger>
                <ContextMenuContent className="w-64">
                    <ContextMenuLabel inset>View Options</ContextMenuLabel>
                    <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
                        Show Grid
                    </ContextMenuCheckboxItem>
                    <ContextMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
                        Show Rulers
                    </ContextMenuCheckboxItem>
                    <ContextMenuCheckboxItem checked={showGuides} onCheckedChange={setShowGuides}>
                        Show Guides
                    </ContextMenuCheckboxItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Preferences</span>
                    </ContextMenuItem>
                </ContextMenuContent>
            </ContextMenu>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Context menu with checkbox items for view options.',
            },
        },
    },
};

// Context menu with radio buttons
export const WithRadioButtons: Story = {
    render: () => {
        const [theme, setTheme] = useState('light');

        return (
            <ContextMenu>
                <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed border-muted-foreground/25">
                    <div className="text-center">
                        <Settings className="mx-auto h-8 w-8 mb-2" />
                        <p>Right click for theme options</p>
                    </div>
                </ContextMenuTrigger>
                <ContextMenuContent className="w-64">
                    <ContextMenuLabel inset>Theme</ContextMenuLabel>
                    <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
                        <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
                        <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
                        <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
                    </ContextMenuRadioGroup>
                    <ContextMenuSeparator />
                    <ContextMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Customize</span>
                    </ContextMenuItem>
                </ContextMenuContent>
            </ContextMenu>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Context menu with radio buttons for theme selection.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border-2 border-purple-200 bg-purple-50">
                <div className="text-center">
                    <Heart className="mx-auto h-8 w-8 mb-2 text-purple-600" />
                    <p className="text-purple-800">Custom styled context menu</p>
                </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64 border-2 border-purple-200 bg-purple-50">
                <ContextMenuItem className="hover:bg-purple-100">
                    <Heart className="mr-2 h-4 w-4 text-red-500" />
                    <span>Add to Favorites</span>
                </ContextMenuItem>
                <ContextMenuItem className="hover:bg-purple-100">
                    <Star className="mr-2 h-4 w-4 text-yellow-500" />
                    <span>Star</span>
                </ContextMenuItem>
                <ContextMenuItem className="hover:bg-purple-100">
                    <Download className="mr-2 h-4 w-4 text-green-500" />
                    <span>Download</span>
                </ContextMenuItem>
                <ContextMenuSeparator className="bg-purple-200" />
                <ContextMenuItem className="hover:bg-purple-100">
                    <Share className="mr-2 h-4 w-4 text-blue-500" />
                    <span>Share</span>
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Context menu with custom purple styling and colored icons.',
            },
        },
    },
};

// Card with context menu
export const CardWithContextMenu: Story = {
    render: () => (
        <ContextMenu>
            <ContextMenuTrigger>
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
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
                <ContextMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy</span>
                    <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Download className="mr-2 h-4 w-4" />
                    <span>Download</span>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem>
                    <Share className="mr-2 h-4 w-4" />
                    <span>Share</span>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Card component with context menu for file actions.',
            },
        },
    },
};

// Context menu with shortcuts
export const WithShortcuts: Story = {
    render: () => (
        <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed border-muted-foreground/25">
                Right click for actions with shortcuts
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
                <ContextMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                    <ContextMenuShortcut>⌘E</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy</span>
                    <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Cut className="mr-2 h-4 w-4" />
                    <span>Cut</span>
                    <ContextMenuShortcut>⌘X</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Paste className="mr-2 h-4 w-4" />
                    <span>Paste</span>
                    <ContextMenuShortcut>⌘V</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem>
                    <Search className="mr-2 h-4 w-4" />
                    <span>Find</span>
                    <ContextMenuShortcut>⌘F</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Preferences</span>
                    <ContextMenuShortcut>⌘,</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                    <ContextMenuShortcut>⌫</ContextMenuShortcut>
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Context menu with keyboard shortcuts for all actions.',
            },
        },
    },
};
