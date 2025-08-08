import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Label } from '../Label';
import { Textarea } from './index';

const meta: Meta<typeof Textarea> = {
    title: 'UI/Textarea',
    component: Textarea,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A textarea component for multi-line text input. Built with proper styling and accessibility features.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        placeholder: {
            control: { type: 'text' },
            description: 'Placeholder text for the textarea',
        },
        disabled: {
            control: { type: 'boolean' },
            description: 'Whether the textarea is disabled',
        },
        rows: {
            control: { type: 'number' },
            description: 'Number of visible text lines',
        },
        'aria-invalid': {
            control: { type: 'boolean' },
            description: 'Whether the textarea has an invalid value',
        },
    },
    args: {
        placeholder: 'Enter your text here...',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic textarea
export const Default: Story = {
    render: () => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="Type your message here." />
        </div>
    ),
};

// With label
export const WithLabel: Story = {
    render: () => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" placeholder="Tell us a little bit about yourself..." rows={4} />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Textarea with a label for better accessibility.',
            },
        },
    },
};

// Different sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="small">Small</Label>
                <Textarea id="small" placeholder="Small textarea" className="min-h-12 text-sm" />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="default">Default</Label>
                <Textarea id="default" placeholder="Default textarea" />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="large">Large</Label>
                <Textarea id="large" placeholder="Large textarea" className="min-h-24 text-lg" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Textareas with different sizes using Tailwind CSS classes.',
            },
        },
    },
};

// States
export const States: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="default">Default</Label>
                <Textarea id="default" placeholder="Default state" />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="focused">Focused</Label>
                <Textarea id="focused" placeholder="Click to focus" autoFocus />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="disabled">Disabled</Label>
                <Textarea id="disabled" placeholder="Disabled textarea" disabled />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="invalid">Invalid</Label>
                <Textarea id="invalid" placeholder="Invalid textarea" aria-invalid="true" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different states of the textarea component.',
            },
        },
    },
};

// Form example
export const FormExample: Story = {
    render: () => (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Contact Form</CardTitle>
                <CardDescription>
                    Send us a message and we'll get back to you as soon as possible.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="name">Name</Label>
                    <input
                        id="name"
                        type="text"
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Enter your name"
                    />
                </div>
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <input
                        id="email"
                        type="email"
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Enter your email"
                    />
                </div>
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Type your message here..." rows={4} />
                </div>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A complete contact form example with textarea integration.',
            },
        },
    },
};

// Character count
export const WithCharacterCount: Story = {
    render: () => {
        const maxLength = 500;
        const [value, setValue] = React.useState('');
        const remaining = maxLength - value.length;

        return (
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    maxLength={maxLength}
                    rows={4}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{value.length} characters</span>
                    <span>{remaining} remaining</span>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Textarea with character count and remaining characters display.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="rounded">Rounded</Label>
                <Textarea id="rounded" placeholder="Rounded textarea" className="rounded-full" />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="gradient">Gradient Border</Label>
                <Textarea
                    id="gradient"
                    placeholder="Textarea with gradient border"
                    className="border-2 border-gradient-to-r from-purple-500 to-pink-500 focus:border-purple-600"
                />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="dashed">Dashed Border</Label>
                <Textarea
                    id="dashed"
                    placeholder="Textarea with dashed border"
                    className="border-2 border-dashed border-blue-500"
                />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Textareas with custom styling using Tailwind CSS classes.',
            },
        },
    },
};

// Resizable
export const Resizable: Story = {
    render: () => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="resizable">Resizable Textarea</Label>
            <Textarea
                id="resizable"
                placeholder="This textarea can be resized by dragging the bottom-right corner..."
                className="resize"
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Textarea with resize functionality enabled.',
            },
        },
    },
};

// Read-only
export const ReadOnly: Story = {
    render: () => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="readonly">Read-only Textarea</Label>
            <Textarea
                id="readonly"
                value="This is a read-only textarea. The content cannot be modified by the user."
                readOnly
                className="bg-muted"
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Read-only textarea for displaying non-editable content.',
            },
        },
    },
};
