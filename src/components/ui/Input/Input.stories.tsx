import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './index';
import { Search, Mail, Lock, User } from 'lucide-react';

const meta: Meta<typeof Input> = {
    title: 'UI/Input',
    component: Input,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A flexible input component with built-in styling and accessibility features. Supports various input types and states.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: { type: 'select' },
            options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'file'],
            description: 'The type of input field',
        },
        placeholder: {
            control: { type: 'text' },
            description: 'Placeholder text for the input',
        },
        disabled: {
            control: { type: 'boolean' },
            description: 'Whether the input is disabled',
        },
        required: {
            control: { type: 'boolean' },
            description: 'Whether the input is required',
        },
        'aria-invalid': {
            control: { type: 'boolean' },
            description: 'Whether the input has an invalid value',
        },
    },
    args: {
        placeholder: 'Enter text...',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default input
export const Default: Story = {
    args: {
        placeholder: 'Enter text...',
    },
};

// Different input types
export const Types: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div>
                <label className="text-sm font-medium mb-2 block">Text</label>
                <Input type="text" placeholder="Enter text..." />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input type="email" placeholder="Enter email..." />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Password</label>
                <Input type="password" placeholder="Enter password..." />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Number</label>
                <Input type="number" placeholder="Enter number..." />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <Input type="search" placeholder="Search..." />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">File</label>
                <Input type="file" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different input types with appropriate styling and behavior.',
            },
        },
    },
};

// With icons
export const WithIcons: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input className="pl-10" placeholder="Search..." />
            </div>
            <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input className="pl-10" type="email" placeholder="Enter email..." />
            </div>
            <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input className="pl-10" type="password" placeholder="Enter password..." />
            </div>
            <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input className="pl-10" placeholder="Enter username..." />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Input fields with icons positioned on the left side.',
            },
        },
    },
};

// States
export const States: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div>
                <label className="text-sm font-medium mb-2 block">Default</label>
                <Input placeholder="Default state" />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Focused</label>
                <Input placeholder="Click to focus" autoFocus />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Disabled</label>
                <Input placeholder="Disabled input" disabled />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Invalid</label>
                <Input placeholder="Invalid input" aria-invalid="true" />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Required</label>
                <Input placeholder="Required field" required />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different states of the input component including default, focused, disabled, invalid, and required.',
            },
        },
    },
};

// Sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div>
                <label className="text-sm font-medium mb-2 block">Default</label>
                <Input placeholder="Default size" />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Large</label>
                <Input className="h-12 text-lg" placeholder="Large input" />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Small</label>
                <Input className="h-7 text-sm" placeholder="Small input" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Input fields with different sizes using Tailwind CSS classes.',
            },
        },
    },
};

// Form example
export const FormExample: Story = {
    render: () => (
        <form className="space-y-4 w-full max-w-sm">
            <div>
                <label htmlFor="name" className="text-sm font-medium mb-2 block">
                    Full Name
                </label>
                <Input id="name" placeholder="Enter your full name" required />
            </div>
            <div>
                <label htmlFor="email" className="text-sm font-medium mb-2 block">
                    Email Address
                </label>
                <Input id="email" type="email" placeholder="Enter your email" required />
            </div>
            <div>
                <label htmlFor="password" className="text-sm font-medium mb-2 block">
                    Password
                </label>
                <Input id="password" type="password" placeholder="Enter your password" required />
            </div>
            <div>
                <label htmlFor="phone" className="text-sm font-medium mb-2 block">
                    Phone Number
                </label>
                <Input id="phone" type="tel" placeholder="Enter your phone number" />
            </div>
        </form>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A complete form example showing proper labeling and different input types.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-sm">
            <div>
                <label className="text-sm font-medium mb-2 block">Rounded</label>
                <Input className="rounded-full" placeholder="Rounded input" />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">With Border</label>
                <Input className="border-2 border-blue-500 focus:border-blue-600" placeholder="Blue border" />
            </div>
            <div>
                <label className="text-sm font-medium mb-2 block">Gradient Background</label>
                <Input className="bg-gradient-to-r from-purple-100 to-pink-100 border-purple-300" placeholder="Gradient background" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Custom styling examples using Tailwind CSS classes.',
            },
        },
    },
}; 