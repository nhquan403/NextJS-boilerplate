import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../Button';
import { Label } from '../Label';
import { Checkbox } from './index';

const meta: Meta<typeof Checkbox> = {
    title: 'UI/Checkbox',
    component: Checkbox,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A checkbox component for selecting multiple options. Built with Radix UI Checkbox primitive.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        checked: {
            control: { type: 'boolean' },
            description: 'Whether the checkbox is checked',
        },
        disabled: {
            control: { type: 'boolean' },
            description: 'Whether the checkbox is disabled',
        },
        'aria-invalid': {
            control: { type: 'boolean' },
            description: 'Whether the checkbox has an invalid value',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic checkbox
export const Default: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Checkbox id="terms" />
            <Label htmlFor="terms">Accept terms and conditions</Label>
        </div>
    ),
};

// Checked state
export const Checked: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Checkbox id="checked" defaultChecked />
            <Label htmlFor="checked">I agree to the terms</Label>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Checkbox in checked state.',
            },
        },
    },
};

// Disabled state
export const Disabled: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Checkbox id="disabled" disabled />
                <Label htmlFor="disabled">Disabled unchecked</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="disabled-checked" defaultChecked disabled />
                <Label htmlFor="disabled-checked">Disabled checked</Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Checkboxes in disabled state, both checked and unchecked.',
            },
        },
    },
};

// Invalid state
export const Invalid: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Checkbox id="invalid" aria-invalid="true" />
            <Label htmlFor="invalid">Required field (invalid)</Label>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Checkbox with invalid state for form validation.',
            },
        },
    },
};

// Multiple checkboxes
export const Multiple: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="space-y-2">
                <Label className="text-base font-medium">Select your interests</Label>
                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="sports" />
                        <Label htmlFor="sports">Sports</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="music" />
                        <Label htmlFor="music">Music</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="reading" />
                        <Label htmlFor="reading">Reading</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="travel" />
                        <Label htmlFor="travel">Travel</Label>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple checkboxes for selecting multiple options.',
            },
        },
    },
};

// Form example
export const FormExample: Story = {
    render: () => {
        const [agreed, setAgreed] = useState(false);
        const [newsletter, setNewsletter] = useState(false);
        const [marketing, setMarketing] = useState(false);

        return (
            <div className="space-y-6 w-full max-w-md">
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Registration Form</h3>

                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="terms" checked={agreed} onCheckedChange={setAgreed} />
                            <Label htmlFor="terms" className="text-sm">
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
                            <Checkbox
                                id="newsletter"
                                checked={newsletter}
                                onCheckedChange={setNewsletter}
                            />
                            <Label htmlFor="newsletter" className="text-sm">
                                Subscribe to our newsletter
                            </Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="marketing"
                                checked={marketing}
                                onCheckedChange={setMarketing}
                            />
                            <Label htmlFor="marketing" className="text-sm">
                                Receive marketing communications
                            </Label>
                        </div>
                    </div>

                    <Button disabled={!agreed}>Create Account</Button>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'A complete form example with controlled checkboxes and conditional button state.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Checkbox
                    id="custom1"
                    className="border-2 border-purple-500 data-[state=checked]:bg-purple-500"
                />
                <Label htmlFor="custom1">Purple checkbox</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox
                    id="custom2"
                    className="rounded-full border-2 border-green-500 data-[state=checked]:bg-green-500"
                />
                <Label htmlFor="custom2">Rounded green checkbox</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox
                    id="custom3"
                    className="border-2 border-dashed border-blue-500 data-[state=checked]:bg-blue-500"
                />
                <Label htmlFor="custom3">Dashed border checkbox</Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Checkboxes with custom styling using Tailwind CSS classes.',
            },
        },
    },
};

// Sizes
export const Sizes: Story = {
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Checkbox id="small" className="h-3 w-3" />
                <Label htmlFor="small" className="text-sm">
                    Small checkbox
                </Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="default" />
                <Label htmlFor="default">Default checkbox</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="large" className="h-6 w-6" />
                <Label htmlFor="large" className="text-lg">
                    Large checkbox
                </Label>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Checkboxes with different sizes using Tailwind CSS classes.',
            },
        },
    },
};

// Indeterminate state
export const Indeterminate: Story = {
    render: () => {
        const [checkedItems, setCheckedItems] = useState([false, false, false]);

        const allChecked = checkedItems.every(Boolean);
        const someChecked = checkedItems.some(Boolean);

        const handleAllChange = (checked: boolean) => {
            setCheckedItems([checked, checked, checked]);
        };

        const handleItemChange = (index: number, checked: boolean) => {
            const newItems = [...checkedItems];
            newItems[index] = checked;
            setCheckedItems(newItems);
        };

        return (
            <div className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Checkbox
                        id="all"
                        checked={allChecked}
                        ref={(el) => {
                            if (el) {
                                el.indeterminate = someChecked && !allChecked;
                            }
                        }}
                        onCheckedChange={handleAllChange}
                    />
                    <Label htmlFor="all" className="font-medium">
                        Select All
                    </Label>
                </div>

                <div className="ml-6 space-y-2">
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="item1"
                            checked={checkedItems[0]}
                            onCheckedChange={(checked) => handleItemChange(0, checked as boolean)}
                        />
                        <Label htmlFor="item1">Item 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="item2"
                            checked={checkedItems[1]}
                            onCheckedChange={(checked) => handleItemChange(1, checked as boolean)}
                        />
                        <Label htmlFor="item2">Item 2</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="item3"
                            checked={checkedItems[2]}
                            onCheckedChange={(checked) => handleItemChange(2, checked as boolean)}
                        />
                        <Label htmlFor="item3">Item 3</Label>
                    </div>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Checkboxes with indeterminate state for "select all" functionality.',
            },
        },
    },
};
