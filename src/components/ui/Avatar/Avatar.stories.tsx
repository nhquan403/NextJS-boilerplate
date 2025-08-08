import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarFallback, AvatarImage } from './index';
import { User, Mail, Settings, Bell } from 'lucide-react';

const meta: Meta<typeof Avatar> = {
    title: 'UI/Avatar',
    component: Avatar,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'An avatar component for displaying user profile images with fallback support. Built with Radix UI Avatar primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        className: {
            control: { type: 'text' },
            description: 'Additional CSS classes',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default avatar
export const Default: Story = {
    render: () => (
        <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
        </Avatar>
    ),
};

// Different sizes
export const Sizes: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Avatar className="h-6 w-6">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback className="text-xs">CN</AvatarFallback>
            </Avatar>
            <Avatar className="h-8 w-8">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback className="text-lg">CN</AvatarFallback>
            </Avatar>
            <Avatar className="h-16 w-16">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback className="text-xl">CN</AvatarFallback>
            </Avatar>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Avatars with different sizes using Tailwind CSS classes.',
            },
        },
    },
};

// With fallback only
export const WithFallback: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Avatar>
                <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>AB</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>CD</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>EF</AvatarFallback>
            </Avatar>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Avatars with fallback initials when no image is provided.',
            },
        },
    },
};

// With icons in fallback
export const WithIcons: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Avatar>
                <AvatarFallback>
                    <User className="h-4 w-4" />
                </AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>
                    <Mail className="h-4 w-4" />
                </AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>
                    <Settings className="h-4 w-4" />
                </AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>
                    <Bell className="h-4 w-4" />
                </AvatarFallback>
            </Avatar>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Avatars with icons in the fallback when no image is available.',
            },
        },
    },
};

// Multiple avatars
export const MultipleAvatars: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex -space-x-2">
                <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarFallback>+3</AvatarFallback>
                </Avatar>
            </div>
            <div className="flex -space-x-4">
                <Avatar className="h-12 w-12 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>AB</AvatarFallback>
                </Avatar>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple avatars overlapping each other with border styling.',
            },
        },
    },
};

// Status indicators
export const WithStatus: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <div className="relative">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-green-500 border-2 border-background"></div>
            </div>
            <div className="relative">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-yellow-500 border-2 border-background"></div>
            </div>
            <div className="relative">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-background"></div>
            </div>
            <div className="relative">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>EF</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-gray-500 border-2 border-background"></div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Avatars with status indicators showing online, away, busy, and offline states.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12 rounded-lg">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12 border-4 border-purple-500">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12 ring-2 ring-green-500 ring-offset-2">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>AB</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12 bg-gradient-to-r from-purple-500 to-pink-500">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500">EF</AvatarFallback>
            </Avatar>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Avatars with custom styling including different shapes, borders, and gradients.',
            },
        },
    },
};

// User list example
export const UserList: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-md">
            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-muted-foreground">john@example.com</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-medium">Jane Smith</p>
                    <p className="text-sm text-muted-foreground">jane@example.com</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-medium">Alice Brown</p>
                    <p className="text-sm text-muted-foreground">alice@example.com</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-gray-500"></div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A user list example showing avatars with names, emails, and status indicators.',
            },
        },
    },
}; 