import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../Badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Label } from '../Label';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './index';

const meta: Meta<typeof ResizablePanelGroup> = {
    title: 'UI/Resizable',
    component: ResizablePanelGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A resizable component for creating adjustable layouts. Built with react-resizable-panels for smooth resizing.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic resizable layout
export const Default: Story = {
    render: () => (
        <div className="h-[400px] w-full max-w-4xl">
            <ResizablePanelGroup
                direction="horizontal"
                className="min-h-[200px] w-full rounded-lg border"
            >
                <ResizablePanel defaultSize={50}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Panel 1</h3>
                            <p className="text-sm text-muted-foreground">
                                This panel can be resized by dragging the handle.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={50}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Panel 2</h3>
                            <p className="text-sm text-muted-foreground">
                                This panel can also be resized.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    ),
};

// Three panel layout
export const ThreePanels: Story = {
    render: () => (
        <div className="h-[400px] w-full max-w-4xl">
            <ResizablePanelGroup
                direction="horizontal"
                className="min-h-[200px] w-full rounded-lg border"
            >
                <ResizablePanel defaultSize={33}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Left Panel</h3>
                            <p className="text-sm text-muted-foreground">
                                Navigation or sidebar content.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={34}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Center Panel</h3>
                            <p className="text-sm text-muted-foreground">Main content area.</p>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={33}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Right Panel</h3>
                            <p className="text-sm text-muted-foreground">
                                Details or properties panel.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Three-panel layout with resizable sections.',
            },
        },
    },
};

// Vertical layout
export const VerticalLayout: Story = {
    render: () => (
        <div className="h-[400px] w-full max-w-4xl">
            <ResizablePanelGroup
                direction="vertical"
                className="min-h-[200px] w-full rounded-lg border"
            >
                <ResizablePanel defaultSize={60}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Top Panel</h3>
                            <p className="text-sm text-muted-foreground">
                                Main content area with more space.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={40}>
                    <div className="flex h-full items-center justify-center p-6">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold">Bottom Panel</h3>
                            <p className="text-sm text-muted-foreground">Console or output area.</p>
                        </div>
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Vertical layout with top and bottom panels.',
            },
        },
    },
};

// Complex layout
export const ComplexLayout: Story = {
    render: () => (
        <div className="h-[500px] w-full max-w-6xl">
            <ResizablePanelGroup
                direction="horizontal"
                className="min-h-[200px] w-full rounded-lg border"
            >
                <ResizablePanel defaultSize={25}>
                    <div className="flex h-full flex-col">
                        <div className="border-b p-4">
                            <h3 className="font-semibold">Navigation</h3>
                        </div>
                        <div className="flex-1 p-4">
                            <div className="space-y-2">
                                <div className="rounded-md bg-muted p-2">Home</div>
                                <div className="rounded-md bg-muted p-2">Projects</div>
                                <div className="rounded-md bg-muted p-2">Settings</div>
                                <div className="rounded-md bg-muted p-2">Help</div>
                            </div>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={50}>
                    <ResizablePanelGroup direction="vertical">
                        <ResizablePanel defaultSize={70}>
                            <div className="flex h-full flex-col">
                                <div className="border-b p-4">
                                    <h3 className="font-semibold">Main Content</h3>
                                </div>
                                <div className="flex-1 p-4">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Welcome</CardTitle>
                                            <CardDescription>
                                                This is the main content area.
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm text-muted-foreground">
                                                You can resize any panel by dragging the handles
                                                between them.
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </ResizablePanel>
                        <ResizableHandle withHandle />
                        <ResizablePanel defaultSize={30}>
                            <div className="flex h-full flex-col">
                                <div className="border-b p-4">
                                    <h3 className="font-semibold">Console</h3>
                                </div>
                                <div className="flex-1 p-4">
                                    <div className="space-y-2">
                                        <div className="text-xs text-green-600">
                                            ✓ Success: Operation completed
                                        </div>
                                        <div className="text-xs text-blue-600">
                                            ℹ Info: Processing data...
                                        </div>
                                        <div className="text-xs text-yellow-600">
                                            ⚠ Warning: Low memory
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={25}>
                    <div className="flex h-full flex-col">
                        <div className="border-b p-4">
                            <h3 className="font-semibold">Properties</h3>
                        </div>
                        <div className="flex-1 p-4">
                            <div className="space-y-4">
                                <div>
                                    <Label className="text-sm font-medium">Name</Label>
                                    <p className="text-sm text-muted-foreground">Document 1</p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Type</Label>
                                    <Badge variant="outline">File</Badge>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Size</Label>
                                    <p className="text-sm text-muted-foreground">2.3 MB</p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Modified</Label>
                                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Complex layout with navigation, main content, console, and properties panels.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="h-[400px] w-full max-w-4xl">
            <ResizablePanelGroup
                direction="horizontal"
                className="min-h-[200px] w-full rounded-lg border-2 border-purple-200"
            >
                <ResizablePanel defaultSize={50}>
                    <div className="flex h-full items-center justify-center p-6 bg-purple-50">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold text-purple-800">Purple Panel</h3>
                            <p className="text-sm text-purple-600">
                                This panel has custom purple styling.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle className="bg-purple-200" />
                <ResizablePanel defaultSize={50}>
                    <div className="flex h-full items-center justify-center p-6 bg-purple-50">
                        <div className="text-center">
                            <h3 className="text-lg font-semibold text-purple-800">
                                Another Purple Panel
                            </h3>
                            <p className="text-sm text-purple-600">
                                This panel also has custom styling.
                            </p>
                        </div>
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Resizable panels with custom purple styling.',
            },
        },
    },
};

// File explorer layout
export const FileExplorer: Story = {
    render: () => (
        <div className="h-[500px] w-full max-w-6xl">
            <ResizablePanelGroup
                direction="horizontal"
                className="min-h-[200px] w-full rounded-lg border"
            >
                <ResizablePanel defaultSize={20}>
                    <div className="flex h-full flex-col">
                        <div className="border-b p-4">
                            <h3 className="font-semibold">Folders</h3>
                        </div>
                        <div className="flex-1 p-4">
                            <div className="space-y-2">
                                <div className="rounded-md bg-muted p-2">📁 Documents</div>
                                <div className="rounded-md bg-muted p-2">📁 Pictures</div>
                                <div className="rounded-md bg-muted p-2">📁 Downloads</div>
                                <div className="rounded-md bg-muted p-2">📁 Desktop</div>
                            </div>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={60}>
                    <div className="flex h-full flex-col">
                        <div className="border-b p-4">
                            <h3 className="font-semibold">Files</h3>
                        </div>
                        <div className="flex-1 p-4">
                            <div className="grid grid-cols-4 gap-4">
                                <div className="rounded-md border p-3 text-center">
                                    <div className="text-2xl mb-2">📄</div>
                                    <div className="text-sm">document.pdf</div>
                                </div>
                                <div className="rounded-md border p-3 text-center">
                                    <div className="text-2xl mb-2">📄</div>
                                    <div className="text-sm">presentation.pptx</div>
                                </div>
                                <div className="rounded-md border p-3 text-center">
                                    <div className="text-2xl mb-2">📄</div>
                                    <div className="text-sm">spreadsheet.xlsx</div>
                                </div>
                                <div className="rounded-md border p-3 text-center">
                                    <div className="text-2xl mb-2">📄</div>
                                    <div className="text-sm">image.jpg</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={20}>
                    <div className="flex h-full flex-col">
                        <div className="border-b p-4">
                            <h3 className="font-semibold">Details</h3>
                        </div>
                        <div className="flex-1 p-4">
                            <div className="space-y-4">
                                <div>
                                    <Label className="text-sm font-medium">Name</Label>
                                    <p className="text-sm text-muted-foreground">document.pdf</p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Type</Label>
                                    <Badge variant="outline">PDF Document</Badge>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Size</Label>
                                    <p className="text-sm text-muted-foreground">2.3 MB</p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Modified</Label>
                                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'File explorer layout with folders, files, and details panels.',
            },
        },
    },
};
