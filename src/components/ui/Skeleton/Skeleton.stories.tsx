import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardContent, CardHeader } from '../Card';
import { Skeleton } from './index';

const meta: Meta<typeof Skeleton> = {
    title: 'UI/Skeleton',
    component: Skeleton,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A skeleton component for loading states. Built with smooth animations and customizable styling.',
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

// Basic skeleton
export const Default: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
        </div>
    ),
};

// Different sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="text-sm font-medium">Small</div>
                <Skeleton className="h-3 w-20" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Default</div>
                <Skeleton className="h-4 w-32" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Large</div>
                <Skeleton className="h-6 w-40" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Extra Large</div>
                <Skeleton className="h-8 w-48" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Skeleton components with different heights and widths.',
            },
        },
    },
};

// Card skeleton
export const CardSkeleton: Story = {
    render: () => (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <div className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex space-x-2">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-8 w-20" />
                </div>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A complete card skeleton with avatar, text, and buttons.',
            },
        },
    },
};

// Table skeleton
export const TableSkeleton: Story = {
    render: () => (
        <div className="w-full max-w-2xl space-y-4">
            <div className="space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-32" />
            </div>

            <div className="border rounded-lg">
                <div className="p-4 border-b">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-16" />
                    </div>
                </div>

                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="p-4 border-b last:border-b-0">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Skeleton className="h-10 w-10 rounded-full" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-32" />
                                    <Skeleton className="h-3 w-24" />
                                </div>
                            </div>
                            <Skeleton className="h-6 w-16" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A table skeleton with multiple rows and avatars.',
            },
        },
    },
};

// Form skeleton
export const FormSkeleton: Story = {
    render: () => (
        <div className="space-y-6 w-full max-w-md">
            <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-10 w-full" />
            </div>

            <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-full" />
            </div>

            <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-24 w-full" />
            </div>

            <div className="flex space-x-2">
                <Skeleton className="h-10 w-20" />
                <Skeleton className="h-10 w-20" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A form skeleton with labels, inputs, and buttons.',
            },
        },
    },
};

// Avatar skeleton
export const AvatarSkeleton: Story = {
    render: () => (
        <div className="flex items-center space-x-4">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-16 w-16 rounded-full" />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Avatar skeletons in different sizes.',
            },
        },
    },
};

// Button skeleton
export const ButtonSkeleton: Story = {
    render: () => (
        <div className="flex items-center space-x-4">
            <Skeleton className="h-9 w-20 rounded-md" />
            <Skeleton className="h-9 w-24 rounded-md" />
            <Skeleton className="h-9 w-16 rounded-md" />
            <Skeleton className="h-9 w-28 rounded-md" />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Button skeletons with different widths.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="text-sm font-medium">Purple Skeleton</div>
                <Skeleton className="h-4 w-full bg-purple-200" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Green Skeleton</div>
                <Skeleton className="h-4 w-full bg-green-200" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Rounded Skeleton</div>
                <Skeleton className="h-4 w-full rounded-full" />
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Large Rounded Skeleton</div>
                <Skeleton className="h-8 w-full rounded-lg" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Skeleton components with custom colors and border radius.',
            },
        },
    },
};

// Complex layout skeleton
export const ComplexLayout: Story = {
    render: () => (
        <div className="w-full max-w-4xl space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <Skeleton className="h-8 w-8" />
                    <Skeleton className="h-6 w-32" />
                </div>
                <div className="flex items-center space-x-2">
                    <Skeleton className="h-9 w-20" />
                    <Skeleton className="h-9 w-9 rounded-full" />
                </div>
            </div>

            {/* Navigation */}
            <div className="flex space-x-4">
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-8 w-18" />
            </div>

            {/* Main content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Sidebar */}
                <div className="space-y-4">
                    <Skeleton className="h-6 w-24" />
                    <div className="space-y-2">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <Skeleton key={i} className="h-4 w-full" />
                        ))}
                    </div>
                </div>

                {/* Main area */}
                <div className="md:col-span-2 space-y-4">
                    <Skeleton className="h-8 w-48" />
                    <div className="space-y-2">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Skeleton key={i} className="h-4 w-full" />
                        ))}
                    </div>
                    <div className="flex space-x-2">
                        <Skeleton className="h-9 w-24" />
                        <Skeleton className="h-9 w-24" />
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A complex layout skeleton with header, navigation, sidebar, and main content.',
            },
        },
    },
};

// Loading states
export const LoadingStates: Story = {
    render: () => (
        <div className="space-y-6 w-full max-w-md">
            <div className="space-y-2">
                <div className="text-sm font-medium">Loading Profile</div>
                <Card>
                    <CardHeader>
                        <div className="flex items-center space-x-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="h-3 w-24" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-2">
                <div className="text-sm font-medium">Loading List</div>
                <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center space-x-4 p-2 border rounded">
                            <Skeleton className="h-8 w-8 rounded-full" />
                            <div className="space-y-1 flex-1">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-3 w-32" />
                            </div>
                            <Skeleton className="h-6 w-16" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Realistic loading states for common UI patterns.',
            },
        },
    },
};
