import type { Meta, StoryObj } from '@storybook/react';
import { BarChart3, Bell, Calendar, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './index';

const meta: Meta<typeof Tabs> = {
    title: 'UI/Tabs',
    component: Tabs,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A tabs component for organizing content into multiple views. Built with Radix UI Tabs primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        defaultValue: {
            control: { type: 'text' },
            description: 'The default selected tab',
        },
        orientation: {
            control: { type: 'select' },
            options: ['horizontal', 'vertical'],
            description: 'The orientation of the tabs',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic tabs
export const Default: Story = {
    render: () => (
        <Tabs defaultValue="account" className="w-[400px]">
            <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
                <Card>
                    <CardHeader>
                        <CardTitle>Account</CardTitle>
                        <CardDescription>
                            Make changes to your account here. Click save when you're done.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Name</label>
                            <input
                                className="w-full px-3 py-2 border rounded-md"
                                placeholder="Enter your name"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Email</label>
                            <input
                                className="w-full px-3 py-2 border rounded-md"
                                type="email"
                                placeholder="Enter your email"
                            />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="password">
                <Card>
                    <CardHeader>
                        <CardTitle>Password</CardTitle>
                        <CardDescription>
                            Change your password here. After saving, you'll be logged out.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Current password</label>
                            <input className="w-full px-3 py-2 border rounded-md" type="password" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium">New password</label>
                            <input className="w-full px-3 py-2 border rounded-md" type="password" />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="settings">
                <Card>
                    <CardHeader>
                        <CardTitle>Settings</CardTitle>
                        <CardDescription>
                            Manage your account settings and preferences.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This is where you can manage your account settings.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    ),
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <Tabs defaultValue="overview" className="w-[400px]">
            <TabsList>
                <TabsTrigger value="overview">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Overview
                </TabsTrigger>
                <TabsTrigger value="analytics">
                    <FileText className="mr-2 h-4 w-4" />
                    Analytics
                </TabsTrigger>
                <TabsTrigger value="reports">
                    <Calendar className="mr-2 h-4 w-4" />
                    Reports
                </TabsTrigger>
                <TabsTrigger value="notifications">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                </TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
                <Card>
                    <CardHeader>
                        <CardTitle>Overview</CardTitle>
                        <CardDescription>
                            View your account overview and recent activity.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This is the overview tab content.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="analytics">
                <Card>
                    <CardHeader>
                        <CardTitle>Analytics</CardTitle>
                        <CardDescription>View detailed analytics and insights.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This is the analytics tab content.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="reports">
                <Card>
                    <CardHeader>
                        <CardTitle>Reports</CardTitle>
                        <CardDescription>Generate and view reports.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This is the reports tab content.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="notifications">
                <Card>
                    <CardHeader>
                        <CardTitle>Notifications</CardTitle>
                        <CardDescription>Manage your notification preferences.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This is the notifications tab content.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tabs with icons in the triggers for better visual hierarchy.',
            },
        },
    },
};

// Vertical tabs
export const Vertical: Story = {
    render: () => (
        <Tabs defaultValue="account" orientation="vertical" className="w-[400px]">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
                <Card>
                    <CardHeader>
                        <CardTitle>Account</CardTitle>
                        <CardDescription>
                            Make changes to your account here. Click save when you're done.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Name</label>
                            <input
                                className="w-full px-3 py-2 border rounded-md"
                                placeholder="Enter your name"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Email</label>
                            <input
                                className="w-full px-3 py-2 border rounded-md"
                                type="email"
                                placeholder="Enter your email"
                            />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="password">
                <Card>
                    <CardHeader>
                        <CardTitle>Password</CardTitle>
                        <CardDescription>
                            Change your password here. After saving, you'll be logged out.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Current password</label>
                            <input className="w-full px-3 py-2 border rounded-md" type="password" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium">New password</label>
                            <input className="w-full px-3 py-2 border rounded-md" type="password" />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="settings">
                <Card>
                    <CardHeader>
                        <CardTitle>Settings</CardTitle>
                        <CardDescription>
                            Manage your account settings and preferences.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This is where you can manage your account settings.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Vertical tabs layout for different content organization.',
            },
        },
    },
};

// Disabled tabs
export const Disabled: Story = {
    render: () => (
        <Tabs defaultValue="account" className="w-[400px]">
            <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password" disabled>
                    Password
                </TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
                <Card>
                    <CardHeader>
                        <CardTitle>Account</CardTitle>
                        <CardDescription>Make changes to your account here.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Account settings content.</p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="password">
                <Card>
                    <CardHeader>
                        <CardTitle>Password</CardTitle>
                        <CardDescription>This tab is disabled.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Password settings content.</p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="settings">
                <Card>
                    <CardHeader>
                        <CardTitle>Settings</CardTitle>
                        <CardDescription>Manage your settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Settings content.</p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tabs with disabled state for certain tabs.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Tabs defaultValue="account" className="w-[400px]">
            <TabsList className="bg-gradient-to-r from-purple-500 to-pink-500">
                <TabsTrigger
                    value="account"
                    className="data-[state=active]:bg-white data-[state=active]:text-purple-600"
                >
                    Account
                </TabsTrigger>
                <TabsTrigger
                    value="password"
                    className="data-[state=active]:bg-white data-[state=active]:text-purple-600"
                >
                    Password
                </TabsTrigger>
                <TabsTrigger
                    value="settings"
                    className="data-[state=active]:bg-white data-[state=active]:text-purple-600"
                >
                    Settings
                </TabsTrigger>
            </TabsList>
            <TabsContent value="account">
                <Card className="border-purple-200">
                    <CardHeader>
                        <CardTitle>Account</CardTitle>
                        <CardDescription>Custom styled account settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This tab has custom gradient styling.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="password">
                <Card className="border-purple-200">
                    <CardHeader>
                        <CardTitle>Password</CardTitle>
                        <CardDescription>Custom styled password settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This tab has custom gradient styling.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="settings">
                <Card className="border-purple-200">
                    <CardHeader>
                        <CardTitle>Settings</CardTitle>
                        <CardDescription>Custom styled settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            This tab has custom gradient styling.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Tabs with custom gradient styling using Tailwind CSS classes.',
            },
        },
    },
};

// Dashboard example
export const DashboardExample: Story = {
    render: () => (
        <Tabs defaultValue="overview" className="w-full max-w-4xl">
            <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">$45,231.89</div>
                            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+2350</div>
                            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Sales</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+12,234</div>
                            <p className="text-xs text-muted-foreground">+19% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+573</div>
                            <p className="text-xs text-muted-foreground">+201 since last hour</p>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>
            <TabsContent value="analytics">
                <Card>
                    <CardHeader>
                        <CardTitle>Analytics</CardTitle>
                        <CardDescription>View detailed analytics and insights.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            Analytics content goes here.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="reports">
                <Card>
                    <CardHeader>
                        <CardTitle>Reports</CardTitle>
                        <CardDescription>Generate and view reports.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Reports content goes here.</p>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="notifications">
                <Card>
                    <CardHeader>
                        <CardTitle>Notifications</CardTitle>
                        <CardDescription>Manage your notification preferences.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            Notifications content goes here.
                        </p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A dashboard example with tabs containing different types of content.',
            },
        },
    },
};
