import type { Meta, StoryObj } from '@storybook/react';
import {
    Calculator,
    Calendar,
    Clock,
    Copy,
    CreditCard,
    Download,
    Edit,
    FileText,
    Folder,
    Heart,
    Mail,
    MapPin,
    Phone,
    Search,
    Settings,
    Star,
    Trash,
    Upload,
    User,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from './index';

const meta: Meta<typeof Command> = {
    title: 'UI/Command',
    component: Command,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A command palette component for searching and executing commands. Built with cmdk for powerful search functionality.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data
const frameworks = [
    { value: 'next.js', label: 'Next.js', icon: FileText },
    { value: 'sveltekit', label: 'SvelteKit', icon: FileText },
    { value: 'nuxt.js', label: 'Nuxt.js', icon: FileText },
    { value: 'remix', label: 'Remix', icon: FileText },
    { value: 'astro', label: 'Astro', icon: FileText },
];

const actions = [
    { value: 'new-file', label: 'New File', icon: FileText, shortcut: '⌘N' },
    { value: 'new-folder', label: 'New Folder', icon: Folder, shortcut: '⌘⇧N' },
    { value: 'copy', label: 'Copy', icon: Copy, shortcut: '⌘C' },
    { value: 'paste', label: 'Paste', icon: Copy, shortcut: '⌘V' },
    { value: 'cut', label: 'Cut', icon: Edit, shortcut: '⌘X' },
    { value: 'delete', label: 'Delete', icon: Trash, shortcut: '⌫' },
];

const settings = [
    { value: 'profile', label: 'Profile', icon: User },
    { value: 'billing', label: 'Billing', icon: CreditCard },
    { value: 'settings', label: 'Settings', icon: Settings },
    { value: 'calendar', label: 'Calendar', icon: Calendar },
    { value: 'calculator', label: 'Calculator', icon: Calculator },
];

// Basic command palette
export const Default: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Open Command Palette</Button>
                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Type a command or search..." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Suggestions">
                            <CommandItem>
                                <Calendar className="mr-2 h-4 w-4" />
                                <span>Calendar</span>
                            </CommandItem>
                            <CommandItem>
                                <Search className="mr-2 h-4 w-4" />
                                <span>Search</span>
                            </CommandItem>
                            <CommandItem>
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
};

// Command with groups
export const WithGroups: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Open Command Palette</Button>
                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Type a command or search..." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Actions">
                            {actions.map((action) => {
                                const Icon = action.icon;
                                return (
                                    <CommandItem key={action.value}>
                                        <Icon className="mr-2 h-4 w-4" />
                                        <span>{action.label}</span>
                                        <CommandShortcut>{action.shortcut}</CommandShortcut>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                        <CommandSeparator />
                        <CommandGroup heading="Settings">
                            {settings.map((setting) => {
                                const Icon = setting.icon;
                                return (
                                    <CommandItem key={setting.value}>
                                        <Icon className="mr-2 h-4 w-4" />
                                        <span>{setting.label}</span>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Command palette with grouped items and keyboard shortcuts.',
            },
        },
    },
};

// Framework selector
export const FrameworkSelector: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        const [selectedFramework, setSelectedFramework] = useState<string>('');

        return (
            <>
                <div className="flex items-center gap-2">
                    <Button onClick={() => setOpen(true)}>Select Framework</Button>
                    {selectedFramework && <Badge variant="outline">{selectedFramework}</Badge>}
                </div>
                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Search frameworks..." />
                    <CommandList>
                        <CommandEmpty>No framework found.</CommandEmpty>
                        <CommandGroup heading="Frameworks">
                            {frameworks.map((framework) => {
                                const Icon = framework.icon;
                                return (
                                    <CommandItem
                                        key={framework.value}
                                        onSelect={() => {
                                            setSelectedFramework(framework.label);
                                            setOpen(false);
                                        }}
                                    >
                                        <Icon className="mr-2 h-4 w-4" />
                                        <span>{framework.label}</span>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Framework selector with search functionality and selection state.',
            },
        },
    },
};

// Contact search
export const ContactSearch: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        const contacts = [
            { name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', icon: User },
            { name: 'Jane Smith', email: 'jane@example.com', phone: '+1 234 567 891', icon: User },
            { name: 'Bob Johnson', email: 'bob@example.com', phone: '+1 234 567 892', icon: User },
            {
                name: 'Alice Brown',
                email: 'alice@example.com',
                phone: '+1 234 567 893',
                icon: User,
            },
        ];

        return (
            <>
                <Button onClick={() => setOpen(true)}>Search Contacts</Button>
                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Search contacts..." />
                    <CommandList>
                        <CommandEmpty>No contacts found.</CommandEmpty>
                        <CommandGroup heading="Contacts">
                            {contacts.map((contact) => {
                                const Icon = contact.icon;
                                return (
                                    <CommandItem key={contact.email}>
                                        <Icon className="mr-2 h-4 w-4" />
                                        <div className="flex flex-col">
                                            <span>{contact.name}</span>
                                            <span className="text-xs text-muted-foreground">
                                                {contact.email}
                                            </span>
                                        </div>
                                        <CommandShortcut>{contact.phone}</CommandShortcut>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Contact search with detailed information and phone numbers.',
            },
        },
    },
};

// File browser
export const FileBrowser: Story = {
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
            <>
                <Button onClick={() => setOpen(true)}>Browse Files</Button>
                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Search files..." />
                    <CommandList>
                        <CommandEmpty>No files found.</CommandEmpty>
                        <CommandGroup heading="Files">
                            {files.map((file) => {
                                const Icon = file.icon;
                                return (
                                    <CommandItem key={file.name}>
                                        <Icon className="mr-2 h-4 w-4" />
                                        <div className="flex flex-col">
                                            <span>{file.name}</span>
                                            <span className="text-xs text-muted-foreground">
                                                {file.type}
                                            </span>
                                        </div>
                                        <CommandShortcut>{file.size}</CommandShortcut>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'File browser with file types and sizes.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Custom Styled Command</Button>
                <CommandDialog
                    open={open}
                    onOpenChange={setOpen}
                    className="border-2 border-purple-200"
                >
                    <CommandInput placeholder="Search with custom styling..." />
                    <CommandList className="[&_[cmdk-item]]:hover:bg-purple-100">
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Custom Items">
                            <CommandItem className="hover:bg-purple-100">
                                <Heart className="mr-2 h-4 w-4 text-red-500" />
                                <span>Favorites</span>
                            </CommandItem>
                            <CommandItem className="hover:bg-purple-100">
                                <Star className="mr-2 h-4 w-4 text-yellow-500" />
                                <span>Starred</span>
                            </CommandItem>
                            <CommandItem className="hover:bg-purple-100">
                                <Download className="mr-2 h-4 w-4 text-green-500" />
                                <span>Downloads</span>
                            </CommandItem>
                            <CommandItem className="hover:bg-purple-100">
                                <Upload className="mr-2 h-4 w-4 text-blue-500" />
                                <span>Uploads</span>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Command palette with custom purple styling and colored icons.',
            },
        },
    },
};

// Inline command
export const InlineCommand: Story = {
    render: () => {
        return (
            <div className="w-full max-w-md">
                <Command className="rounded-lg border shadow-md">
                    <CommandInput placeholder="Type a command..." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Quick Actions">
                            <CommandItem>
                                <Mail className="mr-2 h-4 w-4" />
                                <span>Send Email</span>
                                <CommandShortcut>⌘E</CommandShortcut>
                            </CommandItem>
                            <CommandItem>
                                <Phone className="mr-2 h-4 w-4" />
                                <span>Call</span>
                                <CommandShortcut>⌘P</CommandShortcut>
                            </CommandItem>
                            <CommandItem>
                                <MapPin className="mr-2 h-4 w-4" />
                                <span>Navigate</span>
                                <CommandShortcut>⌘N</CommandShortcut>
                            </CommandItem>
                            <CommandItem>
                                <Clock className="mr-2 h-4 w-4" />
                                <span>Schedule</span>
                                <CommandShortcut>⌘S</CommandShortcut>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Inline command component without dialog wrapper.',
            },
        },
    },
};

// Command with badges
export const WithBadges: Story = {
    render: () => {
        const [open, setOpen] = useState(false);

        const items = [
            { value: 'new', label: 'New Project', icon: FileText, badge: 'Hot' },
            { value: 'recent', label: 'Recent Files', icon: Clock, badge: '5' },
            { value: 'favorites', label: 'Favorites', icon: Heart, badge: '12' },
            { value: 'trash', label: 'Trash', icon: Trash, badge: '3' },
        ];

        return (
            <>
                <Button onClick={() => setOpen(true)}>Command with Badges</Button>
                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Search items..." />
                    <CommandList>
                        <CommandEmpty>No items found.</CommandEmpty>
                        <CommandGroup heading="Items">
                            {items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <CommandItem key={item.value}>
                                        <Icon className="mr-2 h-4 w-4" />
                                        <span>{item.label}</span>
                                        <Badge variant="secondary" className="ml-auto">
                                            {item.badge}
                                        </Badge>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Command palette with badges for additional information.',
            },
        },
    },
};
