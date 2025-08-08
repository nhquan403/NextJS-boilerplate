import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from './index';

const meta: Meta<typeof AspectRatio> = {
    title: 'UI/AspectRatio',
    component: AspectRatio,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A component for maintaining consistent width/height ratios. Built with Radix UI AspectRatio primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        ratio: {
            control: { type: 'number', min: 0.1, max: 10, step: 0.1 },
            description: 'The aspect ratio (width / height)',
        },
    },
    args: {
        ratio: 16 / 9,
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic aspect ratio
export const Default: Story = {
    render: (args) => (
        <div className="w-full max-w-md">
            <AspectRatio ratio={args.ratio} className="bg-muted">
                <img
                    src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                    alt="Photo"
                    className="object-cover w-full h-full rounded-md"
                />
            </AspectRatio>
        </div>
    ),
};

// Different ratios
export const DifferentRatios: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-2xl">
            <div className="space-y-2">
                <h3 className="text-sm font-medium">16:9 (Landscape)</h3>
                <AspectRatio ratio={16 / 9} className="bg-muted">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">4:3 (Standard)</h3>
                <AspectRatio ratio={4 / 3} className="bg-muted">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">1:1 (Square)</h3>
                <AspectRatio ratio={1} className="bg-muted">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">3:4 (Portrait)</h3>
                <AspectRatio ratio={3 / 4} className="bg-muted">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different aspect ratios for various content types.',
            },
        },
    },
};

// Video content
export const VideoContent: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-2xl">
            <div className="space-y-2">
                <h3 className="text-sm font-medium">Video (16:9)</h3>
                <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden">
                    <iframe
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        title="YouTube video"
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Video (4:3)</h3>
                <AspectRatio ratio={4 / 3} className="bg-muted rounded-md overflow-hidden">
                    <iframe
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        title="YouTube video"
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </AspectRatio>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'AspectRatio with video content and iframes.',
            },
        },
    },
};

// Card layout
export const CardLayout: Story = {
    render: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
            <div className="border rounded-lg overflow-hidden">
                <AspectRatio ratio={16 / 9}>
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full"
                    />
                </AspectRatio>
                <div className="p-4">
                    <h3 className="font-semibold">Card Title</h3>
                    <p className="text-sm text-muted-foreground">Card description goes here.</p>
                </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
                <AspectRatio ratio={4 / 3}>
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full"
                    />
                </AspectRatio>
                <div className="p-4">
                    <h3 className="font-semibold">Another Card</h3>
                    <p className="text-sm text-muted-foreground">Another card description.</p>
                </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
                <AspectRatio ratio={1}>
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full"
                    />
                </AspectRatio>
                <div className="p-4">
                    <h3 className="font-semibold">Square Card</h3>
                    <p className="text-sm text-muted-foreground">Square aspect ratio card.</p>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'AspectRatio used in card layouts with different ratios.',
            },
        },
    },
};

// Custom content
export const CustomContent: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-2xl">
            <div className="space-y-2">
                <h3 className="text-sm font-medium">Gradient Background</h3>
                <AspectRatio
                    ratio={16 / 9}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-md"
                >
                    <div className="flex items-center justify-center text-white">
                        <div className="text-center">
                            <h2 className="text-2xl font-bold">Custom Content</h2>
                            <p className="text-blue-100">
                                This is custom content in an aspect ratio container
                            </p>
                        </div>
                    </div>
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Pattern Background</h3>
                <AspectRatio ratio={4 / 3} className="bg-muted rounded-md">
                    <div className="flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                                <span className="text-2xl">🎨</span>
                            </div>
                            <h3 className="font-semibold">Pattern Design</h3>
                            <p className="text-sm text-muted-foreground">Custom pattern content</p>
                        </div>
                    </div>
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Loading State</h3>
                <AspectRatio ratio={1} className="bg-muted rounded-md">
                    <div className="flex items-center justify-center">
                        <div className="text-center">
                            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" />
                            <p className="text-sm text-muted-foreground">Loading...</p>
                        </div>
                    </div>
                </AspectRatio>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'AspectRatio with custom content like gradients, patterns, and loading states.',
            },
        },
    },
};

// Responsive behavior
export const ResponsiveBehavior: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-4xl">
            <div className="space-y-2">
                <h3 className="text-sm font-medium">Responsive Container</h3>
                <div className="w-full max-w-md mx-auto">
                    <AspectRatio ratio={16 / 9} className="bg-muted rounded-md">
                        <img
                            src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                            alt="Photo"
                            className="object-cover w-full h-full rounded-md"
                        />
                    </AspectRatio>
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Full Width</h3>
                <AspectRatio ratio={21 / 9} className="bg-muted rounded-md">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Small Container</h3>
                <div className="w-32 mx-auto">
                    <AspectRatio ratio={1} className="bg-muted rounded-md">
                        <img
                            src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                            alt="Photo"
                            className="object-cover w-full h-full rounded-md"
                        />
                    </AspectRatio>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'AspectRatio behavior in different container sizes and responsive layouts.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-2xl">
            <div className="space-y-2">
                <h3 className="text-sm font-medium">Rounded Corners</h3>
                <AspectRatio ratio={16 / 9} className="bg-muted rounded-xl overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full"
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Border Styling</h3>
                <AspectRatio ratio={4 / 3} className="bg-muted rounded-md border-4 border-primary">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-medium">Shadow Effect</h3>
                <AspectRatio ratio={1} className="bg-muted rounded-md shadow-lg">
                    <img
                        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
                        alt="Photo"
                        className="object-cover w-full h-full rounded-md"
                    />
                </AspectRatio>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'AspectRatio with custom styling including rounded corners, borders, and shadows.',
            },
        },
    },
};
