import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, Globe, MapPin, User } from 'lucide-react';
import { Label } from '../Label';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from './index';

const meta: Meta<typeof Select> = {
    title: 'UI/Select',
    component: Select,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A select component for choosing from a list of options. Built with Radix UI Select primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        disabled: {
            control: { type: 'boolean' },
            description: 'Whether the select is disabled',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic select
export const Default: Story = {
    render: () => (
        <Select>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="option1">Option 1</SelectItem>
                <SelectItem value="option2">Option 2</SelectItem>
                <SelectItem value="option3">Option 3</SelectItem>
            </SelectContent>
        </Select>
    ),
};

// With label
export const WithLabel: Story = {
    render: () => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="framework">Framework</Label>
            <Select>
                <SelectTrigger id="framework">
                    <SelectValue placeholder="Select a framework" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="react">React</SelectItem>
                    <SelectItem value="vue">Vue</SelectItem>
                    <SelectItem value="angular">Angular</SelectItem>
                    <SelectItem value="svelte">Svelte</SelectItem>
                </SelectContent>
            </Select>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Select component with a label for better accessibility.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="country">Country</Label>
                <Select>
                    <SelectTrigger id="country">
                        <Globe className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="au">Australia</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="location">Location</Label>
                <Select>
                    <SelectTrigger id="location">
                        <MapPin className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Select a location" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="nyc">New York City</SelectItem>
                        <SelectItem value="london">London</SelectItem>
                        <SelectItem value="tokyo">Tokyo</SelectItem>
                        <SelectItem value="paris">Paris</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Select components with icons in the trigger.',
            },
        },
    },
};

// With groups
export const WithGroups: Story = {
    render: () => (
        <Select>
            <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Fruits</SelectLabel>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="banana">Banana</SelectItem>
                    <SelectItem value="orange">Orange</SelectItem>
                    <SelectItem value="grape">Grape</SelectItem>
                </SelectGroup>
                <SelectGroup>
                    <SelectLabel>Vegetables</SelectLabel>
                    <SelectItem value="carrot">Carrot</SelectItem>
                    <SelectItem value="broccoli">Broccoli</SelectItem>
                    <SelectItem value="spinach">Spinach</SelectItem>
                    <SelectItem value="tomato">Tomato</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Select with grouped options using SelectGroup and SelectLabel.',
            },
        },
    },
};

// Different sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="small">Small</Label>
                <Select>
                    <SelectTrigger id="small" size="sm">
                        <SelectValue placeholder="Small select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="default">Default</Label>
                <Select>
                    <SelectTrigger id="default">
                        <SelectValue placeholder="Default select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Select components with different sizes.',
            },
        },
    },
};

// Disabled state
export const Disabled: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="disabled">Disabled Select</Label>
                <Select disabled>
                    <SelectTrigger id="disabled">
                        <SelectValue placeholder="Disabled select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="disabled-item">Disabled Item</Label>
                <Select>
                    <SelectTrigger id="disabled-item">
                        <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2" disabled>
                            Disabled Option
                        </SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Select components in disabled state and with disabled items.',
            },
        },
    },
};

// Form example
export const FormExample: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="name">Name</Label>
                <input
                    id="name"
                    type="text"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Enter your name"
                />
            </div>
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="role">Role</Label>
                <Select>
                    <SelectTrigger id="role">
                        <User className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="admin">Administrator</SelectItem>
                        <SelectItem value="user">User</SelectItem>
                        <SelectItem value="moderator">Moderator</SelectItem>
                        <SelectItem value="guest">Guest</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="timezone">Timezone</Label>
                <Select>
                    <SelectTrigger id="timezone">
                        <Calendar className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>North America</SelectLabel>
                            <SelectItem value="est">Eastern Time</SelectItem>
                            <SelectItem value="cst">Central Time</SelectItem>
                            <SelectItem value="mst">Mountain Time</SelectItem>
                            <SelectItem value="pst">Pacific Time</SelectItem>
                        </SelectGroup>
                        <SelectGroup>
                            <SelectLabel>Europe</SelectLabel>
                            <SelectItem value="gmt">GMT</SelectItem>
                            <SelectItem value="cet">Central European Time</SelectItem>
                            <SelectItem value="eet">Eastern European Time</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A complete form example with input field and select components.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="gradient">Gradient Select</Label>
                <Select>
                    <SelectTrigger
                        id="gradient"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
                    >
                        <SelectValue placeholder="Gradient select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="rounded">Rounded Select</Label>
                <Select>
                    <SelectTrigger id="rounded" className="rounded-full">
                        <SelectValue placeholder="Rounded select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="option1">Option 1</SelectItem>
                        <SelectItem value="option2">Option 2</SelectItem>
                        <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Select components with custom styling using Tailwind CSS classes.',
            },
        },
    },
};
