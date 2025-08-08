import type { Meta, StoryObj } from '@storybook/react';
import { AlertCircle, Info } from 'lucide-react';
import { Checkbox } from '../Checkbox';
import { Input } from '../Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Select';
import { Switch } from '../Switch';
import { Textarea } from '../Textarea';
import { Label } from './index';

const meta: Meta<typeof Label> = {
    title: 'UI/Label',
    component: Label,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A label component for form elements. Built with Radix UI Label primitive for accessibility.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        children: {
            control: { type: 'text' },
            description: 'The content to display in the label',
        },
        htmlFor: {
            control: { type: 'text' },
            description: 'The ID of the form element this label is for',
        },
    },
    args: {
        children: 'Label',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic label
export const Default: Story = {
    render: () => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Enter your email" />
        </div>
    ),
};

// With different form elements
export const WithFormElements: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Enter your name" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" placeholder="Tell us about yourself..." />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="country">Country</Label>
                <Select>
                    <SelectTrigger id="country">
                        <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">I agree to the terms and conditions</Label>
            </div>

            <div className="flex items-center space-x-2">
                <Switch id="notifications" />
                <Label htmlFor="notifications">Enable notifications</Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with different form elements including input, textarea, select, checkbox, and switch.',
            },
        },
    },
};

// Required labels
export const Required: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email">
                    Email <span className="text-red-500">*</span>
                </Label>
                <Input id="email" type="email" placeholder="Enter your email" required />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="password">
                    Password <span className="text-red-500">*</span>
                </Label>
                <Input id="password" type="password" placeholder="Enter your password" required />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="bio">
                    Bio <span className="text-muted-foreground">(Optional)</span>
                </Label>
                <Textarea id="bio" placeholder="Tell us about yourself..." />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with required field indicators and optional field labels.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email" className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-muted-foreground" />
                    Email Address
                </Label>
                <Input id="email" type="email" placeholder="Enter your email" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="password" className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    Password
                </Label>
                <Input id="password" type="password" placeholder="Enter your password" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="bio" className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-blue-500" />
                    Biography
                </Label>
                <Textarea id="bio" placeholder="Tell us about yourself..." />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with icons for better visual hierarchy and context.',
            },
        },
    },
};

// Different sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="small" className="text-xs">
                    Small Label
                </Label>
                <Input id="small" placeholder="Small input" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="default">Default Label</Label>
                <Input id="default" placeholder="Default input" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="large" className="text-lg">
                    Large Label
                </Label>
                <Input id="large" placeholder="Large input" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with different text sizes using Tailwind CSS classes.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="purple" className="text-purple-600 font-bold">
                    Purple Label
                </Label>
                <Input id="purple" placeholder="Purple styled input" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label
                    htmlFor="gradient"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-bold"
                >
                    Gradient Label
                </Label>
                <Input id="gradient" placeholder="Gradient styled input" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="underline" className="border-b-2 border-blue-500 pb-1">
                    Underlined Label
                </Label>
                <Input id="underline" placeholder="Underlined styled input" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with custom styling using Tailwind CSS classes.',
            },
        },
    },
};

// Disabled state
export const Disabled: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="disabled">Disabled Input</Label>
                <Input id="disabled" placeholder="This input is disabled" disabled />
            </div>

            <div className="flex items-center space-x-2">
                <Checkbox id="disabled-checkbox" disabled />
                <Label htmlFor="disabled-checkbox">Disabled Checkbox</Label>
            </div>

            <div className="flex items-center space-x-2">
                <Switch id="disabled-switch" disabled />
                <Label htmlFor="disabled-switch">Disabled Switch</Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with disabled form elements. The labels automatically adapt to the disabled state.',
            },
        },
    },
};

// Form validation
export const FormValidation: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="valid" className="text-green-600">
                    Valid Input
                </Label>
                <Input id="valid" placeholder="This input is valid" className="border-green-500" />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="invalid" className="text-red-600">
                    Invalid Input
                </Label>
                <Input
                    id="invalid"
                    placeholder="This input has an error"
                    className="border-red-500"
                    aria-invalid="true"
                />
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="warning" className="text-yellow-600">
                    Warning Input
                </Label>
                <Input
                    id="warning"
                    placeholder="This input has a warning"
                    className="border-yellow-500"
                />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Labels with different validation states and corresponding colors.',
            },
        },
    },
};

// Complex form example
export const ComplexForm: Story = {
    render: () => (
        <div className="space-y-6 w-full max-w-md">
            <div className="space-y-4">
                <h3 className="text-lg font-medium">Registration Form</h3>

                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="fullname">
                        Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input id="fullname" placeholder="Enter your full name" required />
                </div>

                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="email">
                        Email Address <span className="text-red-500">*</span>
                    </Label>
                    <Input id="email" type="email" placeholder="Enter your email" required />
                </div>

                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="phone">
                        Phone Number <span className="text-muted-foreground">(Optional)</span>
                    </Label>
                    <Input id="phone" type="tel" placeholder="Enter your phone number" />
                </div>

                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="bio">Biography</Label>
                    <Textarea id="bio" placeholder="Tell us about yourself..." rows={3} />
                </div>

                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="country">Country</Label>
                    <Select>
                        <SelectTrigger id="country">
                            <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="us">United States</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                            <SelectItem value="ca">Canada</SelectItem>
                            <SelectItem value="au">Australia</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="terms" />
                        <Label htmlFor="terms">
                            I agree to the{' '}
                            <a href="#" className="text-primary underline">
                                Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="#" className="text-primary underline">
                                Privacy Policy
                            </a>
                        </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                        <Switch id="newsletter" />
                        <Label htmlFor="newsletter">Subscribe to our newsletter</Label>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A complex registration form example showing various label use cases.',
            },
        },
    },
};
