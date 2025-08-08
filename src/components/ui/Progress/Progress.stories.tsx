import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Progress } from './index';

const meta: Meta<typeof Progress> = {
    title: 'UI/Progress',
    component: Progress,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A progress component for displaying loading states and completion percentages. Built with Radix UI Progress primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {
            control: { type: 'range', min: 0, max: 100, step: 1 },
            description: 'The progress value (0-100)',
        },
        className: {
            control: { type: 'text' },
            description: 'Additional CSS classes',
        },
    },
    args: {
        value: 50,
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic progress
export const Default: Story = {
    render: (args) => (
        <div className="w-full max-w-sm space-y-2">
            <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{args.value}%</span>
            </div>
            <Progress value={args.value} />
        </div>
    ),
};

// Different values
export const DifferentValues: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Low Progress</span>
                    <span>25%</span>
                </div>
                <Progress value={25} />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Medium Progress</span>
                    <span>50%</span>
                </div>
                <Progress value={50} />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>High Progress</span>
                    <span>75%</span>
                </div>
                <Progress value={75} />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Complete</span>
                    <span>100%</span>
                </div>
                <Progress value={100} />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Progress bars with different completion values.',
            },
        },
    },
};

// Animated progress
export const Animated: Story = {
    render: () => {
        const [progress, setProgress] = useState(0);

        useEffect(() => {
            const timer = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prev + 10;
                });
            }, 500);

            return () => clearInterval(timer);
        }, []);

        return (
            <div className="w-full max-w-sm space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Loading...</span>
                    <span>{progress}%</span>
                </div>
                <Progress value={progress} />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Animated progress bar that automatically increments.',
            },
        },
    },
};

// Different sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Small</span>
                    <span>50%</span>
                </div>
                <Progress value={50} className="h-1" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Default</span>
                    <span>50%</span>
                </div>
                <Progress value={50} />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Large</span>
                    <span>50%</span>
                </div>
                <Progress value={50} className="h-4" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Extra Large</span>
                    <span>50%</span>
                </div>
                <Progress value={50} className="h-6" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Progress bars with different heights using Tailwind CSS classes.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Purple Progress</span>
                    <span>60%</span>
                </div>
                <Progress value={60} className="bg-purple-100" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Green Progress</span>
                    <span>80%</span>
                </div>
                <Progress value={80} className="bg-green-100" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Rounded Progress</span>
                    <span>40%</span>
                </div>
                <Progress value={40} className="rounded-full bg-blue-100" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Progress bars with custom colors and styling.',
            },
        },
    },
};

// File upload example
export const FileUpload: Story = {
    render: () => {
        const [uploadProgress, setUploadProgress] = useState(0);

        useEffect(() => {
            const timer = setInterval(() => {
                setUploadProgress((prev) => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prev + Math.random() * 15;
                });
            }, 200);

            return () => clearInterval(timer);
        }, []);

        return (
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>File Upload</CardTitle>
                    <CardDescription>Uploading document.pdf...</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{Math.round(uploadProgress)}%</span>
                    </div>
                    <Progress value={uploadProgress} />
                    <p className="text-xs text-muted-foreground">
                        {uploadProgress >= 100 ? 'Upload complete!' : 'Uploading...'}
                    </p>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'A file upload example with animated progress.',
            },
        },
    },
};

// Task completion example
export const TaskCompletion: Story = {
    render: () => {
        const tasks = [
            { name: 'Setup project', completed: 100 },
            { name: 'Install dependencies', completed: 100 },
            { name: 'Configure database', completed: 75 },
            { name: 'Write tests', completed: 25 },
            { name: 'Deploy to production', completed: 0 },
        ];

        const totalProgress = tasks.reduce((sum, task) => sum + task.completed, 0) / tasks.length;

        return (
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Project Setup</CardTitle>
                    <CardDescription>
                        Overall progress: {Math.round(totalProgress)}%
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Progress value={totalProgress} />

                    <div className="space-y-3">
                        {tasks.map((task, index) => (
                            <div key={index} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>{task.name}</span>
                                    <span>{task.completed}%</span>
                                </div>
                                <Progress value={task.completed} className="h-1" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'A task completion example with multiple progress bars.',
            },
        },
    },
};

// Status-based progress
export const StatusBased: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Success</span>
                    <span>100%</span>
                </div>
                <Progress value={100} className="bg-green-100" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Warning</span>
                    <span>75%</span>
                </div>
                <Progress value={75} className="bg-yellow-100" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Error</span>
                    <span>25%</span>
                </div>
                <Progress value={25} className="bg-red-100" />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Info</span>
                    <span>50%</span>
                </div>
                <Progress value={50} className="bg-blue-100" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Progress bars with different status colors.',
            },
        },
    },
};

// Indeterminate progress
export const Indeterminate: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Loading...</span>
                    <span>Unknown</span>
                </div>
                <div className="bg-primary/20 relative h-2 w-full overflow-hidden rounded-full">
                    <div className="bg-primary h-full w-1/3 animate-pulse rounded-full" />
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span>Processing...</span>
                    <span>Unknown</span>
                </div>
                <div className="bg-primary/20 relative h-2 w-full overflow-hidden rounded-full">
                    <div className="bg-primary h-full w-1/2 animate-pulse rounded-full" />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Indeterminate progress bars for unknown completion states.',
            },
        },
    },
};
