import type { Meta, StoryObj } from '@storybook/react';
import {
    AlertCircle,
    CheckCircle,
    HelpCircle,
    Info,
    Mail,
    Phone,
    Settings,
    User,
} from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './index';

const meta: Meta<typeof Tooltip> = {
    title: 'UI/Tooltip',
    component: Tooltip,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A tooltip component for displaying additional information on hover. Built with Radix UI Tooltip primitive.',
            },
        },
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <TooltipProvider>
                <Story />
            </TooltipProvider>
        ),
    ],
    argTypes: {
        delayDuration: {
            control: { type: 'number' },
            description: 'Delay before showing the tooltip (in milliseconds)',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic tooltip
export const Default: Story = {
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>This is a tooltip</p>
            </TooltipContent>
        </Tooltip>
    ),
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Info className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Information tooltip</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                        <HelpCircle className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Help tooltip</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                        <AlertCircle className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Warning tooltip</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                        <CheckCircle className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Success tooltip</p>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with different icons for various contexts.',
            },
        },
    },
};

// Different positions
export const Positions: Story = {
    render: () => (
        <div className="grid grid-cols-3 gap-4 items-center justify-items-center">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Top</Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                    <p>Tooltip on top</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Right</Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                    <p>Tooltip on right</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Bottom</Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                    <p>Tooltip on bottom</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Left</Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                    <p>Tooltip on left</p>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips positioned on different sides of the trigger element.',
            },
        },
    },
};

// With badges
export const WithBadges: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Badge variant="secondary" className="cursor-help">
                        Beta
                    </Badge>
                </TooltipTrigger>
                <TooltipContent>
                    <p>This feature is in beta testing</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Badge variant="destructive" className="cursor-help">
                        Critical
                    </Badge>
                </TooltipTrigger>
                <TooltipContent>
                    <p>This is a critical issue</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Badge variant="outline" className="cursor-help">
                        New
                    </Badge>
                </TooltipTrigger>
                <TooltipContent>
                    <p>This is a new feature</p>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with badges for status indicators.',
            },
        },
    },
};

// Form elements
export const FormElements: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="flex items-center gap-2">
                <label className="text-sm font-medium">Email</label>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Enter your email address</p>
                    </TooltipContent>
                </Tooltip>
            </div>

            <div className="flex items-center gap-2">
                <label className="text-sm font-medium">Password</label>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <AlertCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Password must be at least 8 characters</p>
                    </TooltipContent>
                </Tooltip>
            </div>

            <div className="flex items-center gap-2">
                <label className="text-sm font-medium">Phone</label>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Include country code</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with form labels for additional context.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Purple Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent className="bg-purple-500 text-white">
                    <p>Custom purple tooltip</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Green Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent className="bg-green-500 text-white">
                    <p>Custom green tooltip</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Large Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent className="text-base px-4 py-2">
                    <p>Large tooltip with more padding</p>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with custom colors and styling.',
            },
        },
    },
};

// Complex content
export const ComplexContent: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">
                        <User className="h-4 w-4 mr-2" />
                        Profile
                    </Button>
                </TooltipTrigger>
                <TooltipContent className="w-64">
                    <div className="space-y-2">
                        <h4 className="font-medium">User Profile</h4>
                        <p className="text-xs text-muted-foreground">
                            Manage your account settings and preferences
                        </p>
                        <div className="flex items-center gap-2 text-xs">
                            <Mail className="h-3 w-3" />
                            <span>user@example.com</span>
                        </div>
                    </div>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                    </Button>
                </TooltipTrigger>
                <TooltipContent className="w-64">
                    <div className="space-y-2">
                        <h4 className="font-medium">Settings</h4>
                        <p className="text-xs text-muted-foreground">
                            Configure application preferences and options
                        </p>
                        <div className="flex items-center gap-2 text-xs">
                            <Phone className="h-3 w-3" />
                            <span>+1 (555) 123-4567</span>
                        </div>
                    </div>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with complex content including headers, descriptions, and icons.',
            },
        },
    },
};

// Delay variations
export const DelayVariations: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                    <Button variant="outline">Instant</Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Shows immediately</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="outline">500ms Delay</Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Shows after 500ms</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={1000}>
                <TooltipTrigger asChild>
                    <Button variant="outline">1s Delay</Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Shows after 1 second</p>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with different delay durations.',
            },
        },
    },
};

// Disabled tooltip
export const Disabled: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" disabled>
                        Disabled Button
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>This button is disabled</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Enabled Button</Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>This button is enabled</p>
                </TooltipContent>
            </Tooltip>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tooltips with disabled trigger elements.',
            },
        },
    },
};
