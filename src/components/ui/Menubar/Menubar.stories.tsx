import type { Meta, StoryObj } from '@storybook/react';
import {
    AlignCenter,
    AlignLeft,
    AlignRight,
    Bell,
    Bold,
    Copy,
    Download,
    Edit,
    Eye,
    EyeOff,
    Folder,
    Heart,
    HelpCircle,
    Italic,
    LogOut,
    Mail,
    MapPin,
    Monitor,
    Moon,
    Palette,
    Pause,
    Phone,
    Play,
    Plus,
    Redo,
    Save,
    Settings,
    Share,
    SkipBack,
    SkipForward,
    Star,
    Sun,
    Trash2,
    Underline,
    Undo,
    User,
    Volume2,
} from 'lucide-react';
import {
    Menubar,
    MenubarCheckboxItem,
    MenubarContent,
    MenubarItem,
    MenubarLabel,
    MenubarMenu,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSeparator,
    MenubarShortcut,
    MenubarSub,
    MenubarSubContent,
    MenubarSubTrigger,
    MenubarTrigger,
} from './index';

const meta: Meta<typeof Menubar> = {
    title: 'UI/Menubar',
    component: Menubar,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A menubar component for application navigation and actions. Built with Radix UI Menubar primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic menubar
export const Default: Story = {
    render: () => (
        <Menubar>
            <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>New</span>
                        <MenubarShortcut>⌘N</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Folder className="mr-2 h-4 w-4" />
                        <span>Open</span>
                        <MenubarShortcut>⌘O</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Save className="mr-2 h-4 w-4" />
                        <span>Save</span>
                        <MenubarShortcut>⌘S</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Undo className="mr-2 h-4 w-4" />
                        <span>Undo</span>
                        <MenubarShortcut>⌘Z</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Redo className="mr-2 h-4 w-4" />
                        <span>Redo</span>
                        <MenubarShortcut>⌘Y</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <Copy className="mr-2 h-4 w-4" />
                        <span>Copy</span>
                        <MenubarShortcut>⌘C</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Paste</span>
                        <MenubarShortcut>⌘V</MenubarShortcut>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenubarContent>
                    <MenubarCheckboxItem checked>
                        <Eye className="mr-2 h-4 w-4" />
                        <span>Show Toolbar</span>
                    </MenubarCheckboxItem>
                    <MenubarCheckboxItem>
                        <EyeOff className="mr-2 h-4 w-4" />
                        <span>Show Sidebar</span>
                    </MenubarCheckboxItem>
                    <MenubarSeparator />
                    <MenubarRadioGroup value="light">
                        <MenubarLabel inset>Theme</MenubarLabel>
                        <MenubarRadioItem value="light">
                            <Sun className="mr-2 h-4 w-4" />
                            <span>Light</span>
                        </MenubarRadioItem>
                        <MenubarRadioItem value="dark">
                            <Moon className="mr-2 h-4 w-4" />
                            <span>Dark</span>
                        </MenubarRadioItem>
                        <MenubarRadioItem value="system">
                            <Monitor className="mr-2 h-4 w-4" />
                            <span>System</span>
                        </MenubarRadioItem>
                    </MenubarRadioGroup>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    ),
};

// Text editor menubar
export const TextEditor: Story = {
    render: () => (
        <Menubar>
            <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>New Document</span>
                        <MenubarShortcut>⌘N</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Folder className="mr-2 h-4 w-4" />
                        <span>Open...</span>
                        <MenubarShortcut>⌘O</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Save className="mr-2 h-4 w-4" />
                        <span>Save</span>
                        <MenubarShortcut>⌘S</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarSub>
                        <MenubarSubTrigger>
                            <Share className="mr-2 h-4 w-4" />
                            <span>Share</span>
                        </MenubarSubTrigger>
                        <MenubarSubContent>
                            <MenubarItem>
                                <Mail className="mr-2 h-4 w-4" />
                                <span>Email</span>
                            </MenubarItem>
                            <MenubarItem>
                                <Phone className="mr-2 h-4 w-4" />
                                <span>Message</span>
                            </MenubarItem>
                            <MenubarItem>
                                <MapPin className="mr-2 h-4 w-4" />
                                <span>Location</span>
                            </MenubarItem>
                        </MenubarSubContent>
                    </MenubarSub>
                    <MenubarSeparator />
                    <MenubarItem variant="destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Exit</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Undo className="mr-2 h-4 w-4" />
                        <span>Undo</span>
                        <MenubarShortcut>⌘Z</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Redo className="mr-2 h-4 w-4" />
                        <span>Redo</span>
                        <MenubarShortcut>⌘Y</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <Copy className="mr-2 h-4 w-4" />
                        <span>Copy</span>
                        <MenubarShortcut>⌘C</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Paste</span>
                        <MenubarShortcut>⌘V</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                        <MenubarShortcut>⌫</MenubarShortcut>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Format</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Bold className="mr-2 h-4 w-4" />
                        <span>Bold</span>
                        <MenubarShortcut>⌘B</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Italic className="mr-2 h-4 w-4" />
                        <span>Italic</span>
                        <MenubarShortcut>⌘I</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Underline className="mr-2 h-4 w-4" />
                        <span>Underline</span>
                        <MenubarShortcut>⌘U</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <AlignLeft className="mr-2 h-4 w-4" />
                        <span>Align Left</span>
                    </MenubarItem>
                    <MenubarItem>
                        <AlignCenter className="mr-2 h-4 w-4" />
                        <span>Align Center</span>
                    </MenubarItem>
                    <MenubarItem>
                        <AlignRight className="mr-2 h-4 w-4" />
                        <span>Align Right</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Text editor menubar with file, edit, and format menus.',
            },
        },
    },
};

// Media player menubar
export const MediaPlayer: Story = {
    render: () => (
        <Menubar>
            <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Folder className="mr-2 h-4 w-4" />
                        <span>Open File...</span>
                        <MenubarShortcut>⌘O</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Folder className="mr-2 h-4 w-4" />
                        <span>Open Folder...</span>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <Download className="mr-2 h-4 w-4" />
                        <span>Export</span>
                    </MenubarItem>
                    <MenubarItem>
                        <Share className="mr-2 h-4 w-4" />
                        <span>Share</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Playback</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Play className="mr-2 h-4 w-4" />
                        <span>Play</span>
                        <MenubarShortcut>Space</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Pause className="mr-2 h-4 w-4" />
                        <span>Pause</span>
                        <MenubarShortcut>Space</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <SkipBack className="mr-2 h-4 w-4" />
                        <span>Previous</span>
                        <MenubarShortcut>←</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <SkipForward className="mr-2 h-4 w-4" />
                        <span>Next</span>
                        <MenubarShortcut>→</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <Volume2 className="mr-2 h-4 w-4" />
                        <span>Volume</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenubarContent>
                    <MenubarCheckboxItem checked>
                        <Eye className="mr-2 h-4 w-4" />
                        <span>Show Playlist</span>
                    </MenubarCheckboxItem>
                    <MenubarCheckboxItem>
                        <EyeOff className="mr-2 h-4 w-4" />
                        <span>Show Visualizer</span>
                    </MenubarCheckboxItem>
                    <MenubarSeparator />
                    <MenubarRadioGroup value="normal">
                        <MenubarLabel inset>Quality</MenubarLabel>
                        <MenubarRadioItem value="low">
                            <span>Low</span>
                        </MenubarRadioItem>
                        <MenubarRadioItem value="normal">
                            <span>Normal</span>
                        </MenubarRadioItem>
                        <MenubarRadioItem value="high">
                            <span>High</span>
                        </MenubarRadioItem>
                    </MenubarRadioGroup>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Media player menubar with file, playback, and view menus.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Menubar className="border-purple-200 bg-purple-50">
            <MenubarMenu>
                <MenubarTrigger className="text-purple-700 hover:bg-purple-100">
                    Custom
                </MenubarTrigger>
                <MenubarContent className="border-purple-200 bg-purple-50">
                    <MenubarItem className="hover:bg-purple-100">
                        <Heart className="mr-2 h-4 w-4 text-red-500" />
                        <span>Favorites</span>
                    </MenubarItem>
                    <MenubarItem className="hover:bg-purple-100">
                        <Star className="mr-2 h-4 w-4 text-yellow-500" />
                        <span>Starred</span>
                    </MenubarItem>
                    <MenubarItem className="hover:bg-purple-100">
                        <Download className="mr-2 h-4 w-4 text-green-500" />
                        <span>Download</span>
                    </MenubarItem>
                    <MenubarSeparator className="bg-purple-200" />
                    <MenubarItem className="hover:bg-purple-100">
                        <Share className="mr-2 h-4 w-4 text-blue-500" />
                        <span>Share</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger className="text-purple-700 hover:bg-purple-100">
                    Settings
                </MenubarTrigger>
                <MenubarContent className="border-purple-200 bg-purple-50">
                    <MenubarCheckboxItem checked className="hover:bg-purple-100">
                        <Palette className="mr-2 h-4 w-4 text-purple-500" />
                        <span>Custom Theme</span>
                    </MenubarCheckboxItem>
                    <MenubarCheckboxItem className="hover:bg-purple-100">
                        <Bell className="mr-2 h-4 w-4 text-purple-500" />
                        <span>Notifications</span>
                    </MenubarCheckboxItem>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Menubar with custom purple styling and themed content.',
            },
        },
    },
};

// Application menubar
export const ApplicationMenubar: Story = {
    render: () => (
        <Menubar>
            <MenubarMenu>
                <MenubarTrigger>App</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <User className="mr-2 h-4 w-4" />
                        <span>About App</span>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Preferences...</span>
                        <MenubarShortcut>⌘,</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem variant="destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Quit App</span>
                        <MenubarShortcut>⌘Q</MenubarShortcut>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>New</span>
                        <MenubarShortcut>⌘N</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Folder className="mr-2 h-4 w-4" />
                        <span>Open...</span>
                        <MenubarShortcut>⌘O</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Save className="mr-2 h-4 w-4" />
                        <span>Save</span>
                        <MenubarShortcut>⌘S</MenubarShortcut>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <Undo className="mr-2 h-4 w-4" />
                        <span>Undo</span>
                        <MenubarShortcut>⌘Z</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Redo className="mr-2 h-4 w-4" />
                        <span>Redo</span>
                        <MenubarShortcut>⌘Y</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>
                        <Copy className="mr-2 h-4 w-4" />
                        <span>Copy</span>
                        <MenubarShortcut>⌘C</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Paste</span>
                        <MenubarShortcut>⌘V</MenubarShortcut>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenubarContent>
                    <MenubarCheckboxItem checked>
                        <Eye className="mr-2 h-4 w-4" />
                        <span>Show Toolbar</span>
                    </MenubarCheckboxItem>
                    <MenubarCheckboxItem>
                        <EyeOff className="mr-2 h-4 w-4" />
                        <span>Show Sidebar</span>
                    </MenubarCheckboxItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Help</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        <HelpCircle className="mr-2 h-4 w-4" />
                        <span>Documentation</span>
                    </MenubarItem>
                    <MenubarItem>
                        <Mail className="mr-2 h-4 w-4" />
                        <span>Contact Support</span>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Complete application menubar with all standard menus.',
            },
        },
    },
};
