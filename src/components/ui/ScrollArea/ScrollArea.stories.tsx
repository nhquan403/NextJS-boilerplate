import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../Badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { ScrollArea } from './index';

const meta: Meta<typeof ScrollArea> = {
    title: 'UI/ScrollArea',
    component: ScrollArea,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A custom scroll area component that provides a consistent scrolling experience across browsers. Built with Radix UI ScrollArea primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic scroll area
export const Default: Story = {
    render: () => (
        <ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
            <div className="space-y-4">
                <h4 className="text-sm font-medium leading-none">Recent Activity</h4>
                <div className="space-y-4">
                    {Array.from({ length: 20 }, (_, i) => (
                        <div key={i} className="flex items-center space-x-4">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">Activity {i + 1}</p>
                                <p className="text-sm text-muted-foreground">
                                    This is a description of activity {i + 1}.
                                </p>
                            </div>
                            <Badge variant="secondary">{i + 1}</Badge>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    ),
};

// Long content scroll area
export const LongContent: Story = {
    render: () => (
        <ScrollArea className="h-[300px] w-[400px] rounded-md border">
            <div className="p-4 space-y-4">
                <h4 className="text-lg font-semibold">Article Content</h4>
                <div className="space-y-4">
                    {Array.from({ length: 10 }, (_, i) => (
                        <div key={i} className="space-y-2">
                            <h5 className="text-md font-medium">Section {i + 1}</h5>
                            <p className="text-sm text-muted-foreground">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                                ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                                aliquip ex ea commodo consequat.
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Duis aute irure dolor in reprehenderit in voluptate velit esse
                                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                                cupidatat non proident, sunt in culpa qui officia deserunt mollit
                                anim id est laborum.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Scroll area with long article content.',
            },
        },
    },
};

// Horizontal scroll area
export const Horizontal: Story = {
    render: () => (
        <ScrollArea className="w-[350px] whitespace-nowrap rounded-md border">
            <div className="flex w-max space-x-4 p-4">
                {Array.from({ length: 20 }, (_, i) => (
                    <div key={i} className="w-[200px] rounded-md border p-4">
                        <h4 className="font-semibold">Card {i + 1}</h4>
                        <p className="text-sm text-muted-foreground">
                            This is card number {i + 1} in a horizontal scroll area.
                        </p>
                    </div>
                ))}
            </div>
        </ScrollArea>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Horizontal scroll area with cards.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <ScrollArea className="h-[200px] w-[350px] rounded-md border-2 border-purple-200 bg-purple-50">
            <div className="p-4 space-y-4">
                <h4 className="text-sm font-medium leading-none text-purple-800">
                    Custom Styled Content
                </h4>
                <div className="space-y-4">
                    {Array.from({ length: 15 }, (_, i) => (
                        <div
                            key={i}
                            className="flex items-center space-x-4 p-3 rounded-lg bg-purple-100"
                        >
                            <div className="w-2 h-2 bg-purple-500 rounded-full" />
                            <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none text-purple-800">
                                    Purple Item {i + 1}
                                </p>
                                <p className="text-sm text-purple-600">
                                    This item has custom purple styling.
                                </p>
                            </div>
                            <Badge variant="secondary" className="bg-purple-200 text-purple-800">
                                {i + 1}
                            </Badge>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Scroll area with custom purple styling.',
            },
        },
    },
};

// Scroll area in card
export const InCard: Story = {
    render: () => (
        <Card className="w-[400px]">
            <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Recent notifications from your account.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[200px]">
                    <div className="space-y-4">
                        {Array.from({ length: 12 }, (_, i) => (
                            <div key={i} className="flex items-start space-x-4">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                        Notification {i + 1}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        This is a notification message that might be quite long and
                                        need to wrap to multiple lines.
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {i + 1} hour{i !== 0 ? 's' : ''} ago
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Scroll area integrated in a card layout.',
            },
        },
    },
};

// Code scroll area
export const CodeScrollArea: Story = {
    render: () => (
        <ScrollArea className="h-[300px] w-[500px] rounded-md border bg-black">
            <div className="p-4">
                <pre className="text-sm text-green-400">
                    <code>
                        {`import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

function MyComponent() {
  return (
    <ScrollArea className="h-[200px] w-[350px] rounded-md border">
      <div className="p-4">
        <h4 className="text-sm font-medium leading-none">Recent Activity</h4>
        <div className="space-y-4">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  Activity {i + 1}
                </p>
                <p className="text-sm text-muted-foreground">
                  This is a description of activity {i + 1}.
                </p>
              </div>
              <Badge variant="secondary">{i + 1}</Badge>
            </div>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}

export default MyComponent;`}
                    </code>
                </pre>
            </div>
        </ScrollArea>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Scroll area with code content and dark theme.',
            },
        },
    },
};

// List scroll area
export const ListScrollArea: Story = {
    render: () => (
        <ScrollArea className="h-[250px] w-[300px] rounded-md border">
            <div className="p-4">
                <h4 className="text-sm font-medium leading-none mb-4">User List</h4>
                <div className="space-y-2">
                    {Array.from({ length: 50 }, (_, i) => (
                        <div
                            key={i}
                            className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted"
                        >
                            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                                {String.fromCharCode(65 + (i % 26))}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">User {i + 1}</p>
                                <p className="text-xs text-muted-foreground">
                                    user{i + 1}@example.com
                                </p>
                            </div>
                            <Badge
                                variant={
                                    i % 3 === 0 ? 'default' : i % 3 === 1 ? 'secondary' : 'outline'
                                }
                            >
                                {i % 3 === 0 ? 'Admin' : i % 3 === 1 ? 'User' : 'Guest'}
                            </Badge>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Scroll area with a list of users and hover effects.',
            },
        },
    },
};

// Both scrollbars
export const BothScrollbars: Story = {
    render: () => (
        <ScrollArea className="h-[200px] w-[400px] rounded-md border">
            <div className="p-4">
                <div className="grid grid-cols-5 gap-4">
                    {Array.from({ length: 100 }, (_, i) => (
                        <div key={i} className="w-[150px] rounded-md border p-3">
                            <h4 className="font-semibold text-sm">Item {i + 1}</h4>
                            <p className="text-xs text-muted-foreground">
                                This is item number {i + 1} in a grid layout that requires both
                                horizontal and vertical scrolling.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Scroll area with both horizontal and vertical scrollbars.',
            },
        },
    },
};
