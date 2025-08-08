import type { Meta, StoryObj } from '@storybook/react';
import { Download, Mail, Plus, Trash2 } from 'lucide-react';
import { Button } from './index';

const meta: Meta<typeof Button> = {
    title: 'UI/Button',
    component: Button,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A versatile button component with multiple variants, sizes, and states. Built with Radix UI Slot and class-variance-authority for flexible styling.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
            description: 'The visual style variant of the button',
        },
        asChild: {
            control: { type: 'boolean' },
            description: 'Whether to render as a child component using Radix UI Slot',
        },
        disabled: {
            control: { type: 'boolean' },
            description: 'Whether the button is disabled',
        },
        children: {
            control: { type: 'text' },
            description: 'The content to display inside the button',
        },
    },
    args: {
        children: 'Button',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// All variants
export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-4">
                <Button variant="base">Base</Button>
                <Button variant="base" icon={Plus}>
                    Base
                </Button>
                <Button variant="base" icon={Plus} iconPosition="right">
                    Base
                </Button>
                <Button variant="base" isLoading>
                    Base Loading
                </Button>
                <Button variant="base" isLoading loadingText="Loading...">
                    Base Loading
                </Button>
            </div>
            <div className="flex flex-wrap gap-4">
                <Button variant="primary">Default</Button>
                <Button variant="primary" icon={Plus}>
                    Default
                </Button>
                <Button variant="primary" icon={Plus} iconPosition="right">
                    Default
                </Button>
                <Button variant="primary" isLoading>
                    Default Loading
                </Button>
                <Button variant="primary" isLoading loadingText="Loading...">
                    Default Loading
                </Button>
            </div>
            <div className="flex flex-wrap gap-4">
                <Button variant="secondary">Default</Button>
                <Button variant="secondary" icon={Plus}>
                    Secondary
                </Button>
                <Button variant="secondary" icon={Plus} iconPosition="right">
                    Secondary
                </Button>
                <Button variant="secondary" isLoading>
                    Secondary Loading
                </Button>
                <Button variant="secondary" isLoading loadingText="Loading...">
                    Secondary Loading
                </Button>
            </div>
            <div className="flex flex-wrap gap-4">
                <Button variant="ghost">Default</Button>
                <Button variant="ghost" icon={Plus}>
                    Ghost
                </Button>
                <Button variant="ghost" icon={Plus} iconPosition="right">
                    Ghost
                </Button>
                <Button variant="ghost" isLoading>
                    Ghost Loading
                </Button>
                <Button variant="ghost" isLoading loadingText="Loading...">
                    Ghost Loading
                </Button>
            </div>
            <div className="flex flex-wrap gap-4">
                <Button variant="light">Default</Button>
                <Button variant="light" icon={Plus}>
                    Light
                </Button>
                <Button variant="light" icon={Plus} iconPosition="right">
                    Light
                </Button>
                <Button variant="light" isLoading>
                    Light Loading
                </Button>
                <Button variant="light" isLoading loadingText="Loading...">
                    Light Loading
                </Button>
            </div>
            <div className="flex flex-wrap gap-4">
                <Button variant="dark">Default</Button>
                <Button variant="dark" icon={Plus}>
                    Dark
                </Button>
                <Button variant="dark" icon={Plus} iconPosition="right">
                    Dark
                </Button>
                <Button variant="dark" isLoading>
                    Dark Loading
                </Button>
                <Button variant="dark" isLoading loadingText="Loading...">
                    Dark Loading
                </Button>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'All available button variants. Each variant has a distinct visual style for different use cases.',
            },
        },
    },
};

{
    /* <Button variant="destructive">Destructive</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="light">Light</Button> */
}

// All sizes
export const Sizes: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Button variant="secondary">Small</Button>
            <Button variant="secondary">Default</Button>
            <Button variant="secondary">Large</Button>
            <Button variant="secondary">
                <Plus className="h-4 w-4" />
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different button sizes. The icon size is perfect for buttons that only contain an icon.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button variant="secondary">
                <Mail className="mr-2 h-4 w-4" />
                Send Email
            </Button>
            <Button variant="secondary">
                <Download className="mr-2 h-4 w-4" />
                Download
            </Button>
            <Button variant="secondary">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
            </Button>
            <Button variant="secondary">
                <Plus className="h-4 w-4" />
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Buttons can include icons alongside text or as standalone icon buttons.',
            },
        },
    },
};

// Disabled states
export const Disabled: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button disabled>Disabled Default</Button>
            <Button variant="destructive" disabled>
                Disabled Destructive
            </Button>
            <Button variant="secondary" disabled>
                Disabled Outline
            </Button>
            <Button variant="secondary" disabled>
                Disabled Secondary
            </Button>
            <Button variant="ghost" disabled>
                Disabled Ghost
            </Button>
            <Button variant="light" disabled>
                Disabled Link
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Disabled buttons maintain their visual style but are non-interactive.',
            },
        },
    },
};

// Interactive states
export const Interactive: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button>Hover me</Button>
            <Button variant="secondary">Focus me</Button>
            <Button variant="secondary">Click me</Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Try hovering, focusing, and clicking these buttons to see the interactive states.',
            },
        },
    },
};

// As child (using Radix UI Slot)
export const AsChild: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button asChild>
                <a href="#button">Button as Link</a>
            </Button>
            <Button variant="secondary" asChild>
                <a href="#button">Outline as Link</a>
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Using the asChild prop with Radix UI Slot allows the button to render as a different element while maintaining its styling and behavior.',
            },
        },
    },
};

// Loading state (custom implementation)
export const Loading: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button disabled>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Loading...
            </Button>
            <Button variant="secondary" disabled>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Loading...
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Loading state can be implemented by combining disabled state with a spinner icon.',
            },
        },
    },
};

// Full width
export const FullWidth: Story = {
    render: () => (
        <div className="w-full max-w-md space-y-4">
            <Button className="w-full">Full Width Button</Button>
            <Button variant="secondary" className="w-full">
                Full Width Outline
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Buttons can be made full width using Tailwind CSS classes.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600">
                Gradient Button
            </Button>
            <Button className="rounded-full px-8">Rounded Button</Button>
            <Button className="border-2 border-dashed">Dashed Border</Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Custom styling can be applied using Tailwind CSS classes alongside the default button styles.',
            },
        },
    },
};
