import type { Meta, StoryObj } from '@storybook/react';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';
import { Badge } from './index';

const meta: Meta<typeof Badge> = {
    title: 'UI/Badge',
    component: Badge,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A flexible badge component for displaying status, labels, and notifications. Built with Radix UI Slot and class-variance-authority.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['default', 'secondary', 'destructive', 'outline'],
            description: 'The visual style variant of the badge',
        },
        children: {
            control: { type: 'text' },
            description: 'The content to display inside the badge',
        },
    },
    args: {
        children: 'Badge',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default badge
export const Default: Story = {
    args: {
        children: 'Badge',
    },
};

// All variants
export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge variant="default">Default</Badge>
            <Badge variant="neutral">Secondary</Badge>
            <Badge variant="success">Destructive</Badge>
            <Badge variant="error">Outline</Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'All available badge variants. Each variant has a distinct visual style for different use cases.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge>
                <CheckCircle className="h-3 w-3" />
                Success
            </Badge>
            <Badge variant="neutral">
                <Info className="h-3 w-3" />
                Info
            </Badge>
            <Badge variant="error">
                <AlertCircle className="h-3 w-3" />
                Error
            </Badge>
            <Badge variant="warning">
                <X className="h-3 w-3" />
                Dismiss
            </Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Badges can include icons alongside text for better visual communication.',
            },
        },
    },
};

// Status badges
export const StatusBadges: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
                <Badge>Active</Badge>
                <Badge variant="neutral">Pending</Badge>
                <Badge variant="error">Failed</Badge>
                <Badge variant="warning">Draft</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
                <Badge>
                    <CheckCircle className="h-3 w-3" />
                    Completed
                </Badge>
                <Badge variant="neutral">
                    <Info className="h-3 w-3" />
                    In Progress
                </Badge>
                <Badge variant="error">
                    <AlertCircle className="h-3 w-3" />
                    Error
                </Badge>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Common status indicators with appropriate colors and icons.',
            },
        },
    },
};

// Notification badges
export const NotificationBadges: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <div className="relative">
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center">
                    3
                </Badge>
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    <span className="text-xs">📧</span>
                </div>
            </div>
            <div className="relative">
                <Badge
                    variant="error"
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center"
                >
                    5
                </Badge>
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    <span className="text-xs">🔔</span>
                </div>
            </div>
            <div className="relative">
                <Badge
                    variant="neutral"
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center"
                >
                    12
                </Badge>
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    <span className="text-xs">💬</span>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Notification badges positioned on top of icons or elements.',
            },
        },
    },
};

// Category badges
export const CategoryBadges: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
                <Badge>Technology</Badge>
                <Badge variant="neutral">Design</Badge>
                <Badge variant="warning">Marketing</Badge>
                <Badge variant="error">Urgent</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
                <Badge>React</Badge>
                <Badge>TypeScript</Badge>
                <Badge>Next.js</Badge>
                <Badge>Tailwind CSS</Badge>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Badges used for categorizing content, tags, or labels.',
            },
        },
    },
};

// Interactive badges
export const InteractiveBadges: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge className="cursor-pointer hover:bg-primary/90 transition-colors">
                Clickable Badge
            </Badge>
            <Badge
                variant="neutral"
                className="cursor-pointer hover:bg-secondary/90 transition-colors"
            >
                Interactive
            </Badge>
            <Badge variant="warning" className="cursor-pointer hover:bg-accent transition-colors">
                Hover Me
            </Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Interactive badges with hover effects and cursor pointer.',
            },
        },
    },
};

// As child (using Radix UI Slot)
export const AsChild: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge>
                <a href="#badge" className="no-underline">
                    Badge as Link
                </a>
            </Badge>
            <Badge variant="neutral">
                <button type="button" className="border-none bg-transparent p-0">
                    Badge as Button
                </button>
            </Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Using the asChild prop with Radix UI Slot allows the badge to render as a different element while maintaining its styling.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                Gradient Badge
            </Badge>
            <Badge className="rounded-full px-3 py-1">Rounded Badge</Badge>
            <Badge className="border-2 border-dashed">Dashed Border</Badge>
            <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Custom Colors</Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Custom styling examples using Tailwind CSS classes.',
            },
        },
    },
};

// Sizes
export const Sizes: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-2">
            <Badge className="text-xs px-2 py-0.5">Small</Badge>
            <Badge className="text-sm px-3 py-1">Default</Badge>
            <Badge className="text-base px-4 py-1.5">Large</Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Badges with different sizes using Tailwind CSS classes.',
            },
        },
    },
};
