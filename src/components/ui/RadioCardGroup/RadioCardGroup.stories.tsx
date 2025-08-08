import type { Meta, StoryObj } from '@storybook/react';
import {
    Battery,
    Camera,
    CheckCircle,
    CreditCard,
    DollarSign,
    Globe,
    Heart,
    Lock,
    Package,
    Shield,
    Star,
    Truck,
    Unlock,
    Wifi,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../Badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { RadioCardGroup, RadioCardIndicator, RadioCardItem } from './index';

const meta: Meta<typeof RadioCardGroup> = {
    title: 'UI/RadioCardGroup',
    component: RadioCardGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A radio card group component for selecting options with card-based UI. Built with Radix UI RadioGroup primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic radio card group
export const Default: Story = {
    render: () => {
        const [value, setValue] = useState('option-1');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Select an option</h3>
                    <RadioCardGroup value={value} onValueChange={setValue}>
                        <RadioCardItem value="option-1">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div>
                                    <h4 className="font-medium">Option 1</h4>
                                    <p className="text-sm text-muted-foreground">
                                        This is the first option with a description.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="option-2">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div>
                                    <h4 className="font-medium">Option 2</h4>
                                    <p className="text-sm text-muted-foreground">
                                        This is the second option with a description.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="option-3">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div>
                                    <h4 className="font-medium">Option 3</h4>
                                    <p className="text-sm text-muted-foreground">
                                        This is the third option with a description.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected: {value}</div>
            </div>
        );
    },
};

// Payment method selection
export const PaymentMethods: Story = {
    render: () => {
        const [paymentMethod, setPaymentMethod] = useState('credit-card');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Select Payment Method</h3>
                    <RadioCardGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <RadioCardItem value="credit-card">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <CreditCard className="h-5 w-5 text-blue-600" />
                                    <div>
                                        <h4 className="font-medium">Credit Card</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Pay with your credit card
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="paypal">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <DollarSign className="h-5 w-5 text-blue-500" />
                                    <div>
                                        <h4 className="font-medium">PayPal</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Pay with your PayPal account
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="bank-transfer">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <Package className="h-5 w-5 text-green-600" />
                                    <div>
                                        <h4 className="font-medium">Bank Transfer</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Direct bank transfer
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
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
                story: 'Payment method selection with icons and descriptions.',
            },
        },
    },
};

// Shipping options
export const ShippingOptions: Story = {
    render: () => {
        const [shippingOption, setShippingOption] = useState('standard');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Shipping Options</h3>
                    <RadioCardGroup value={shippingOption} onValueChange={setShippingOption}>
                        <RadioCardItem value="standard">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center space-x-3">
                                        <Truck className="h-5 w-5 text-gray-600" />
                                        <div>
                                            <h4 className="font-medium">Standard Shipping</h4>
                                            <p className="text-sm text-muted-foreground">
                                                5-7 business days
                                            </p>
                                        </div>
                                    </div>
                                    <Badge variant="outline">Free</Badge>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="express">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center space-x-3">
                                        <Zap className="h-5 w-5 text-yellow-600" />
                                        <div>
                                            <h4 className="font-medium">Express Shipping</h4>
                                            <p className="text-sm text-muted-foreground">
                                                2-3 business days
                                            </p>
                                        </div>
                                    </div>
                                    <Badge variant="secondary">$9.99</Badge>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="overnight">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center space-x-3">
                                        <Shield className="h-5 w-5 text-red-600" />
                                        <div>
                                            <h4 className="font-medium">Overnight Shipping</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Next business day
                                            </p>
                                        </div>
                                    </div>
                                    <Badge variant="default">$19.99</Badge>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
                </div>
                <div className="text-sm text-muted-foreground">
                    Selected shipping: {shippingOption}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Shipping options with pricing badges and icons.',
            },
        },
    },
};

// Plan selection
export const PlanSelection: Story = {
    render: () => {
        const [plan, setPlan] = useState('basic');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Choose Your Plan</h3>
                    <RadioCardGroup value={plan} onValueChange={setPlan}>
                        <RadioCardItem value="basic">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center justify-between w-full">
                                    <div>
                                        <h4 className="font-medium">Basic Plan</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Perfect for individuals
                                        </p>
                                        <div className="flex items-center space-x-1 mt-1">
                                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                            <span className="text-xs text-muted-foreground">
                                                Essential features
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-semibold">$9</div>
                                        <div className="text-xs text-muted-foreground">/month</div>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="pro">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center justify-between w-full">
                                    <div>
                                        <h4 className="font-medium">Pro Plan</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Great for small teams
                                        </p>
                                        <div className="flex items-center space-x-1 mt-1">
                                            <Heart className="h-3 w-3 text-red-500 fill-current" />
                                            <span className="text-xs text-muted-foreground">
                                                Most popular
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-semibold">$19</div>
                                        <div className="text-xs text-muted-foreground">/month</div>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="enterprise">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center justify-between w-full">
                                    <div>
                                        <h4 className="font-medium">Enterprise Plan</h4>
                                        <p className="text-sm text-muted-foreground">
                                            For large organizations
                                        </p>
                                        <div className="flex items-center space-x-1 mt-1">
                                            <CheckCircle className="h-3 w-3 text-green-500" />
                                            <span className="text-xs text-muted-foreground">
                                                Full features
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-semibold">$49</div>
                                        <div className="text-xs text-muted-foreground">/month</div>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected plan: {plan}</div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Plan selection with pricing and feature indicators.',
            },
        },
    },
};

// Feature selection
export const FeatureSelection: Story = {
    render: () => {
        const [feature, setFeature] = useState('wifi');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Select Features</h3>
                    <RadioCardGroup value={feature} onValueChange={setFeature}>
                        <RadioCardItem value="wifi">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <Wifi className="h-5 w-5 text-blue-600" />
                                    <div>
                                        <h4 className="font-medium">WiFi</h4>
                                        <p className="text-sm text-muted-foreground">
                                            High-speed wireless internet
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="security">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <Lock className="h-5 w-5 text-green-600" />
                                    <div>
                                        <h4 className="font-medium">Security</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Advanced security features
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="battery">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <Battery className="h-5 w-5 text-yellow-600" />
                                    <div>
                                        <h4 className="font-medium">Battery</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Extended battery life
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="camera">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <Camera className="h-5 w-5 text-purple-600" />
                                    <div>
                                        <h4 className="font-medium">Camera</h4>
                                        <p className="text-sm text-muted-foreground">
                                            High-quality camera system
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected feature: {feature}</div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Feature selection with different icons and descriptions.',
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
                    <h3 className="text-lg font-semibold">Custom Styled Options</h3>
                    <RadioCardGroup value={value} onValueChange={setValue}>
                        <RadioCardItem
                            value="option-1"
                            className="border-2 border-purple-200 hover:border-purple-300 data-[state=checked]:border-purple-500"
                        >
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator className="group-data-[state=checked]:bg-purple-500" />
                                <div>
                                    <h4 className="font-medium text-purple-800">Purple Option</h4>
                                    <p className="text-sm text-purple-600">
                                        This option has custom purple styling.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem
                            value="option-2"
                            className="border-2 border-green-200 hover:border-green-300 data-[state=checked]:border-green-500"
                        >
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator className="group-data-[state=checked]:bg-green-500" />
                                <div>
                                    <h4 className="font-medium text-green-800">Green Option</h4>
                                    <p className="text-sm text-green-600">
                                        This option has custom green styling.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem
                            value="option-3"
                            className="border-2 border-orange-200 hover:border-orange-300 data-[state=checked]:border-orange-500"
                        >
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator className="group-data-[state=checked]:bg-orange-500" />
                                <div>
                                    <h4 className="font-medium text-orange-800">Orange Option</h4>
                                    <p className="text-sm text-orange-600">
                                        This option has custom orange styling.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
                </div>
                <div className="text-sm text-muted-foreground">Selected: {value}</div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Radio card group with custom colored styling.',
            },
        },
    },
};

// Disabled state
export const Disabled: Story = {
    render: () => {
        const [value, setValue] = useState('option-1');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Disabled Options</h3>
                    <RadioCardGroup value={value} onValueChange={setValue} disabled>
                        <RadioCardItem value="option-1">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div>
                                    <h4 className="font-medium">Option 1</h4>
                                    <p className="text-sm text-muted-foreground">
                                        This option is disabled.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="option-2">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div>
                                    <h4 className="font-medium">Option 2</h4>
                                    <p className="text-sm text-muted-foreground">
                                        This option is also disabled.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="option-3">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div>
                                    <h4 className="font-medium">Option 3</h4>
                                    <p className="text-sm text-muted-foreground">
                                        This option is disabled too.
                                    </p>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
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
                story: 'Disabled radio card group with non-interactive options.',
            },
        },
    },
};

// In card layout
export const InCard: Story = {
    render: () => {
        const [theme, setTheme] = useState('light');

        return (
            <Card className="w-[500px]">
                <CardHeader>
                    <CardTitle>Theme Selection</CardTitle>
                    <CardDescription>
                        Choose your preferred theme for the application.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <RadioCardGroup value={theme} onValueChange={setTheme}>
                        <RadioCardItem value="light">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                                        <Globe className="h-4 w-4 text-yellow-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">Light Theme</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Clean and bright interface
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="dark">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                                        <Lock className="h-4 w-4 text-gray-300" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">Dark Theme</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Easy on the eyes
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                        <RadioCardItem value="auto">
                            <div className="flex items-center space-x-3">
                                <RadioCardIndicator />
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                        <Unlock className="h-4 w-4 text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">Auto Theme</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Follows system preference
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </RadioCardItem>
                    </RadioCardGroup>
                    <div className="text-sm text-muted-foreground">Selected theme: {theme}</div>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Radio card group integrated in a card layout with theme selection.',
            },
        },
    },
};
