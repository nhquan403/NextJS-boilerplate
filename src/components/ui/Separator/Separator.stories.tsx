import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Separator } from './index';

const meta: Meta<typeof Separator> = {
    title: 'UI/Separator',
    component: Separator,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A separator component for dividing content. Built with Radix UI Separator primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        orientation: {
            control: { type: 'select' },
            options: ['horizontal', 'vertical'],
            description: 'The orientation of the separator',
        },
        decorative: {
            control: { type: 'boolean' },
            description: 'Whether the separator is decorative',
        },
    },
    args: {
        orientation: 'horizontal',
        decorative: true,
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic separator
export const Default: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div>Content above</div>
            <Separator />
            <div>Content below</div>
        </div>
    ),
};

// Horizontal separator
export const Horizontal: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="text-sm text-muted-foreground">
                This is some content above the separator.
            </div>
            <Separator orientation="horizontal" />
            <div className="text-sm text-muted-foreground">
                This is some content below the separator.
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Horizontal separator for dividing content vertically.',
            },
        },
    },
};

// Vertical separator
export const Vertical: Story = {
    render: () => (
        <div className="flex items-center space-x-4 h-8">
            <div className="text-sm">Left content</div>
            <Separator orientation="vertical" />
            <div className="text-sm">Right content</div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Vertical separator for dividing content horizontally.',
            },
        },
    },
};

// In navigation
export const InNavigation: Story = {
    render: () => (
        <div className="flex items-center space-x-4 w-full max-w-md">
            <div className="text-sm font-medium">Home</div>
            <Separator orientation="vertical" />
            <div className="text-sm font-medium">About</div>
            <Separator orientation="vertical" />
            <div className="text-sm font-medium">Contact</div>
            <Separator orientation="vertical" />
            <div className="text-sm font-medium">Blog</div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Vertical separators in navigation menu.',
            },
        },
    },
};

// In cards
export const InCards: Story = {
    render: () => (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description goes here.</CardDescription>
            </CardHeader>
            <Separator />
            <CardContent className="space-y-4">
                <div className="text-sm">This is the main content of the card.</div>
                <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Footer content</span>
                    <span className="text-sm text-muted-foreground">Action</span>
                </div>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Separators used within card components.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-6 w-full max-w-sm">
            <div className="space-y-2">
                <div className="text-sm font-medium">Default</div>
                <Separator />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Thick</div>
                <Separator className="h-0.5" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Colored</div>
                <Separator className="bg-blue-500" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Dashed</div>
                <Separator className="border-dashed border-2" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Gradient</div>
                <Separator className="bg-gradient-to-r from-blue-500 to-purple-500 h-1" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Separators with custom styling using Tailwind CSS classes.',
            },
        },
    },
};

// List separators
export const ListSeparators: Story = {
    render: () => (
        <div className="space-y-2 w-full max-w-sm">
            <div className="flex items-center justify-between p-2">
                <span className="text-sm">Item 1</span>
                <span className="text-sm text-muted-foreground">Value 1</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between p-2">
                <span className="text-sm">Item 2</span>
                <span className="text-sm text-muted-foreground">Value 2</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between p-2">
                <span className="text-sm">Item 3</span>
                <span className="text-sm text-muted-foreground">Value 3</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between p-2">
                <span className="text-sm">Item 4</span>
                <span className="text-sm text-muted-foreground">Value 4</span>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Separators used between list items.',
            },
        },
    },
};

// Form separators
export const FormSeparators: Story = {
    render: () => (
        <div className="space-y-6 w-full max-w-md">
            <div className="space-y-4">
                <div className="text-sm font-medium">Personal Information</div>
                <div className="space-y-2">
                    <div className="text-sm">Name: John Doe</div>
                    <div className="text-sm">Email: john@example.com</div>
                </div>
            </div>

            <Separator />

            <div className="space-y-4">
                <div className="text-sm font-medium">Address</div>
                <div className="space-y-2">
                    <div className="text-sm">Street: 123 Main St</div>
                    <div className="text-sm">City: New York</div>
                    <div className="text-sm">ZIP: 10001</div>
                </div>
            </div>

            <Separator />

            <div className="space-y-4">
                <div className="text-sm font-medium">Preferences</div>
                <div className="space-y-2">
                    <div className="text-sm">Theme: Dark</div>
                    <div className="text-sm">Language: English</div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Separators used to divide form sections.',
            },
        },
    },
};

// Mixed orientations
export const MixedOrientations: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-lg">
            <div className="flex items-center space-x-4">
                <div className="text-sm">Section 1</div>
                <Separator orientation="vertical" />
                <div className="text-sm">Section 2</div>
                <Separator orientation="vertical" />
                <div className="text-sm">Section 3</div>
            </div>

            <Separator orientation="horizontal" />

            <div className="flex items-center space-x-4">
                <div className="text-sm">Subsection A</div>
                <Separator orientation="vertical" />
                <div className="text-sm">Subsection B</div>
            </div>

            <Separator orientation="horizontal" />

            <div className="text-sm">Final content</div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Combination of horizontal and vertical separators.',
            },
        },
    },
};

// Decorative vs semantic
export const DecorativeVsSemantic: Story = {
    render: () => (
        <div className="space-y-6 w-full max-w-sm">
            <div className="space-y-2">
                <div className="text-sm font-medium">Decorative Separator</div>
                <div className="text-sm text-muted-foreground">
                    This separator is purely visual and doesn't convey semantic meaning.
                </div>
                <Separator decorative={true} />
                <div className="text-sm text-muted-foreground">Content continues below.</div>
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Semantic Separator</div>
                <div className="text-sm text-muted-foreground">
                    This separator has semantic meaning and is announced to screen readers.
                </div>
                <Separator decorative={false} aria-label="Content separator" />
                <div className="text-sm text-muted-foreground">Content continues below.</div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Difference between decorative and semantic separators for accessibility.',
            },
        },
    },
};
