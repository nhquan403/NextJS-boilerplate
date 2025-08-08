import type { Meta, StoryObj } from '@storybook/react';
import { Bell, Moon, Shield, Sun, Wifi } from 'lucide-react';
import { useState } from 'react';
import { Label } from '../Label';
import { Switch } from './index';

const meta: Meta<typeof Switch> = {
    title: 'UI/Switch',
    component: Switch,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A switch component for toggling between two states. Built with Radix UI Switch primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        checked: {
            control: { type: 'boolean' },
            description: 'Whether the switch is checked',
        },
        disabled: {
            control: { type: 'boolean' },
            description: 'Whether the switch is disabled',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic switch
export const Default: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Switch id="airplane-mode" />
            <Label htmlFor="airplane-mode">Airplane mode</Label>
        </div>
    ),
};

// With label
export const WithLabel: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Switch id="notifications" />
            <Label htmlFor="notifications">Enable notifications</Label>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Switch with a label for better accessibility.',
            },
        },
    },
};

// Controlled switch
export const Controlled: Story = {
    render: () => {
        const [checked, setChecked] = useState(false);

        return (
            <div className="flex items-center space-x-2">
                <Switch id="controlled" checked={checked} onCheckedChange={setChecked} />
                <Label htmlFor="controlled">{checked ? 'Enabled' : 'Disabled'}</Label>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Controlled switch with state management.',
            },
        },
    },
};

// Disabled state
export const Disabled: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Switch id="disabled-off" disabled />
                <Label htmlFor="disabled-off">Disabled (off)</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="disabled-on" defaultChecked disabled />
                <Label htmlFor="disabled-on">Disabled (on)</Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Switches in disabled state, both on and off.',
            },
        },
    },
};

// Settings example
export const SettingsExample: Story = {
    render: () => {
        const [darkMode, setDarkMode] = useState(false);
        const [notifications, setNotifications] = useState(true);
        const [wifi, setWifi] = useState(true);
        const [security, setSecurity] = useState(false);

        return (
            <div className="space-y-6 w-full max-w-md">
                <h3 className="text-lg font-medium">Settings</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Sun className="h-4 w-4 text-muted-foreground" />
                            <div>
                                <Label htmlFor="dark-mode" className="font-medium">
                                    Dark Mode
                                </Label>
                                <p className="text-sm text-muted-foreground">Use dark theme</p>
                            </div>
                        </div>
                        <Switch id="dark-mode" checked={darkMode} onCheckedChange={setDarkMode} />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-muted-foreground" />
                            <div>
                                <Label htmlFor="notifications" className="font-medium">
                                    Notifications
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Receive push notifications
                                </p>
                            </div>
                        </div>
                        <Switch
                            id="notifications"
                            checked={notifications}
                            onCheckedChange={setNotifications}
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Wifi className="h-4 w-4 text-muted-foreground" />
                            <div>
                                <Label htmlFor="wifi" className="font-medium">
                                    Wi-Fi
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Connect to wireless networks
                                </p>
                            </div>
                        </div>
                        <Switch id="wifi" checked={wifi} onCheckedChange={setWifi} />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Shield className="h-4 w-4 text-muted-foreground" />
                            <div>
                                <Label htmlFor="security" className="font-medium">
                                    Two-Factor Auth
                                </Label>
                                <p className="text-sm text-muted-foreground">Add extra security</p>
                            </div>
                        </div>
                        <Switch id="security" checked={security} onCheckedChange={setSecurity} />
                    </div>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'A settings panel example with multiple switches and descriptions.',
            },
        },
    },
};

// Form example
export const FormExample: Story = {
    render: () => {
        const [agreed, setAgreed] = useState(false);
        const [marketing, setMarketing] = useState(false);
        const [updates, setUpdates] = useState(true);

        return (
            <div className="space-y-6 w-full max-w-md">
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Preferences</h3>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="agreed" className="font-medium">
                                    Terms Agreement
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    I agree to the terms and conditions
                                </p>
                            </div>
                            <Switch id="agreed" checked={agreed} onCheckedChange={setAgreed} />
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="marketing" className="font-medium">
                                    Marketing Emails
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Receive promotional emails
                                </p>
                            </div>
                            <Switch
                                id="marketing"
                                checked={marketing}
                                onCheckedChange={setMarketing}
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="updates" className="font-medium">
                                    Product Updates
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Get notified about new features
                                </p>
                            </div>
                            <Switch id="updates" checked={updates} onCheckedChange={setUpdates} />
                        </div>
                    </div>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'A form example with switches for user preferences.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Switch
                    id="purple"
                    className="data-[state=checked]:bg-purple-500 data-[state=unchecked]:bg-purple-200"
                />
                <Label htmlFor="purple">Purple switch</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch
                    id="green"
                    className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-green-200"
                />
                <Label htmlFor="green">Green switch</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch
                    id="large"
                    className="h-6 w-11 data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-blue-200"
                />
                <Label htmlFor="large">Large blue switch</Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Switches with custom styling using Tailwind CSS classes.',
            },
        },
    },
};

// Sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Switch id="small" className="h-4 w-6" />
                <Label htmlFor="small" className="text-sm">
                    Small switch
                </Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="default" />
                <Label htmlFor="default">Default switch</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="large" className="h-6 w-11" />
                <Label htmlFor="large" className="text-lg">
                    Large switch
                </Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Switches with different sizes using Tailwind CSS classes.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => {
        const [darkMode, setDarkMode] = useState(false);
        const [notifications, setNotifications] = useState(true);

        return (
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        {darkMode ? (
                            <Moon className="h-4 w-4 text-muted-foreground" />
                        ) : (
                            <Sun className="h-4 w-4 text-muted-foreground" />
                        )}
                        <Label htmlFor="dark-mode">{darkMode ? 'Dark Mode' : 'Light Mode'}</Label>
                    </div>
                    <Switch id="dark-mode" checked={darkMode} onCheckedChange={setDarkMode} />
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Bell className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="notifications">Notifications</Label>
                    </div>
                    <Switch
                        id="notifications"
                        checked={notifications}
                        onCheckedChange={setNotifications}
                    />
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Switches with icons that change based on the state.',
            },
        },
    },
};
