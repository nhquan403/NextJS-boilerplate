import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Label } from '../Label';
import { RadioGroup, RadioGroupItem } from './index';

const meta: Meta<typeof RadioGroup> = {
    title: 'UI/RadioGroup',
    component: RadioGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A radio group component for selecting a single option from a list. Built with Radix UI RadioGroup primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic radio group
export const Default: Story = {
    render: () => {
        const [value, setValue] = useState('option-1');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Select an option</Label>
                    <RadioGroup value={value} onValueChange={setValue}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="option-1" id="option-1" />
                            <Label htmlFor="option-1">Option 1</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="option-2" id="option-2" />
                            <Label htmlFor="option-2">Option 2</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="option-3" id="option-3" />
                            <Label htmlFor="option-3">Option 3</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected: {value}</div>
            </div>
        );
    },
};

// Theme selection
export const ThemeSelection: Story = {
    render: () => {
        const [theme, setTheme] = useState('light');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Choose your theme</Label>
                    <RadioGroup value={theme} onValueChange={setTheme}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="light" id="light" />
                            <Label htmlFor="light">Light</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="dark" id="dark" />
                            <Label htmlFor="dark">Dark</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="system" id="system" />
                            <Label htmlFor="system">System</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected theme: {theme}</div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Theme selection with light, dark, and system options.',
            },
        },
    },
};

// Payment method selection
export const PaymentMethod: Story = {
    render: () => {
        const [paymentMethod, setPaymentMethod] = useState('credit-card');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Select payment method</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="credit-card" id="credit-card" />
                            <Label htmlFor="credit-card">Credit Card</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="debit-card" id="debit-card" />
                            <Label htmlFor="debit-card">Debit Card</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="paypal" id="paypal" />
                            <Label htmlFor="paypal">PayPal</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                            <Label htmlFor="bank-transfer">Bank Transfer</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="text-sm text-muted-foreground">
                    Selected payment method: {paymentMethod}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Payment method selection with various options.',
            },
        },
    },
};

// Notification preferences
export const NotificationPreferences: Story = {
    render: () => {
        const [notificationType, setNotificationType] = useState('email');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Notification preferences</Label>
                    <RadioGroup value={notificationType} onValueChange={setNotificationType}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="email" id="email" />
                            <Label htmlFor="email">Email notifications</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="sms" id="sms" />
                            <Label htmlFor="sms">SMS notifications</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="push" id="push" />
                            <Label htmlFor="push">Push notifications</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="none" id="none" />
                            <Label htmlFor="none">No notifications</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="text-sm text-muted-foreground">
                    Selected notification type: {notificationType}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Notification preferences with different notification types.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const [value, setValue] = useState('option-1');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Custom styled options</Label>
                    <RadioGroup value={value} onValueChange={setValue}>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border-2 border-purple-200 bg-purple-50">
                            <RadioGroupItem
                                value="option-1"
                                id="custom-option-1"
                                className="border-purple-300 text-purple-600"
                            />
                            <Label htmlFor="custom-option-1" className="text-purple-800">
                                Purple Option 1
                            </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border-2 border-purple-200 bg-purple-50">
                            <RadioGroupItem
                                value="option-2"
                                id="custom-option-2"
                                className="border-purple-300 text-purple-600"
                            />
                            <Label htmlFor="custom-option-2" className="text-purple-800">
                                Purple Option 2
                            </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border-2 border-purple-200 bg-purple-50">
                            <RadioGroupItem
                                value="option-3"
                                id="custom-option-3"
                                className="border-purple-300 text-purple-600"
                            />
                            <Label htmlFor="custom-option-3" className="text-purple-800">
                                Purple Option 3
                            </Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected: {value}</div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Radio group with custom purple styling.',
            },
        },
    },
};

// Radio group in card
export const InCard: Story = {
    render: () => {
        const [plan, setPlan] = useState('basic');

        return (
            <Card className="w-96">
                <CardHeader>
                    <CardTitle>Choose your plan</CardTitle>
                    <CardDescription>Select the plan that best fits your needs.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <RadioGroup value={plan} onValueChange={setPlan}>
                        <div className="flex items-center space-x-2 p-4 rounded-lg border">
                            <RadioGroupItem value="basic" id="basic" />
                            <div className="flex-1">
                                <Label htmlFor="basic" className="text-base font-medium">
                                    Basic
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    $9/month - Essential features
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 p-4 rounded-lg border">
                            <RadioGroupItem value="pro" id="pro" />
                            <div className="flex-1">
                                <Label htmlFor="pro" className="text-base font-medium">
                                    Pro
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    $19/month - Advanced features
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 p-4 rounded-lg border">
                            <RadioGroupItem value="enterprise" id="enterprise" />
                            <div className="flex-1">
                                <Label htmlFor="enterprise" className="text-base font-medium">
                                    Enterprise
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    $49/month - Full features
                                </p>
                            </div>
                        </div>
                    </RadioGroup>
                    <div className="text-sm text-muted-foreground">Selected plan: {plan}</div>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Radio group integrated in a card layout with plan selection.',
            },
        },
    },
};

// Disabled radio group
export const Disabled: Story = {
    render: () => {
        const [value, setValue] = useState('option-1');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Disabled options</Label>
                    <RadioGroup value={value} onValueChange={setValue} disabled>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="option-1" id="disabled-option-1" />
                            <Label htmlFor="disabled-option-1">Option 1</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="option-2" id="disabled-option-2" />
                            <Label htmlFor="disabled-option-2">Option 2</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="option-3" id="disabled-option-3" />
                            <Label htmlFor="disabled-option-3">Option 3</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="text-sm text-muted-foreground">
                    Selected: {value} (Radio group is disabled)
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Disabled radio group with non-interactive options.',
            },
        },
    },
};

// Multiple radio groups
export const MultipleGroups: Story = {
    render: () => {
        const [theme, setTheme] = useState('light');
        const [language, setLanguage] = useState('en');
        const [timezone, setTimezone] = useState('utc');

        return (
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label>Theme</Label>
                    <RadioGroup value={theme} onValueChange={setTheme}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="light" id="theme-light" />
                            <Label htmlFor="theme-light">Light</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="dark" id="theme-dark" />
                            <Label htmlFor="theme-dark">Dark</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="system" id="theme-system" />
                            <Label htmlFor="theme-system">System</Label>
                        </div>
                    </RadioGroup>
                </div>

                <div className="space-y-2">
                    <Label>Language</Label>
                    <RadioGroup value={language} onValueChange={setLanguage}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="en" id="lang-en" />
                            <Label htmlFor="lang-en">English</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="es" id="lang-es" />
                            <Label htmlFor="lang-es">Spanish</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="fr" id="lang-fr" />
                            <Label htmlFor="lang-fr">French</Label>
                        </div>
                    </RadioGroup>
                </div>

                <div className="space-y-2">
                    <Label>Timezone</Label>
                    <RadioGroup value={timezone} onValueChange={setTimezone}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="utc" id="tz-utc" />
                            <Label htmlFor="tz-utc">UTC</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="est" id="tz-est" />
                            <Label htmlFor="tz-est">Eastern Time</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="pst" id="tz-pst" />
                            <Label htmlFor="tz-pst">Pacific Time</Label>
                        </div>
                    </RadioGroup>
                </div>

                <div className="text-sm text-muted-foreground">
                    Theme: {theme} | Language: {language} | Timezone: {timezone}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Multiple radio groups for different settings categories.',
            },
        },
    },
};
