import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Label } from '../Label';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './index';

const meta: Meta<typeof InputOTP> = {
    title: 'UI/InputOTP',
    component: InputOTP,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A one-time password input component for verification codes. Built with input-otp for accessibility and user experience.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic OTP input
export const Default: Story = {
    render: () => {
        const [value, setValue] = useState('');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Enter your verification code</Label>
                    <InputOTP
                        value={value}
                        onChange={(value) => setValue(value)}
                        maxLength={6}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
};

// OTP with separator
export const WithSeparator: Story = {
    render: () => {
        const [value, setValue] = useState('');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Enter your verification code</Label>
                    <InputOTP
                        value={value}
                        onChange={(value) => setValue(value)}
                        maxLength={6}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.slice(0, 3).map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                                <InputOTPSeparator />
                                {slots.slice(3).map((slot, index) => (
                                    <InputOTPSlot key={index + 3} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'OTP input with separator for better readability.',
            },
        },
    },
};

// 4-digit OTP
export const FourDigit: Story = {
    render: () => {
        const [value, setValue] = useState('');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Enter 4-digit code</Label>
                    <InputOTP
                        value={value}
                        onChange={(value) => setValue(value)}
                        maxLength={4}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: '4-digit OTP input for shorter verification codes.',
            },
        },
    },
};

// 8-digit OTP
export const EightDigit: Story = {
    render: () => {
        const [value, setValue] = useState('');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Enter 8-digit code</Label>
                    <InputOTP
                        value={value}
                        onChange={(value) => setValue(value)}
                        maxLength={8}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.slice(0, 4).map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                                <InputOTPSeparator />
                                {slots.slice(4).map((slot, index) => (
                                    <InputOTPSlot key={index + 4} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: '8-digit OTP input with separator for longer codes.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const [value, setValue] = useState('');

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Custom styled OTP</Label>
                    <InputOTP
                        value={value}
                        onChange={(value) => setValue(value)}
                        maxLength={6}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.map((slot, index) => (
                                    <InputOTPSlot
                                        key={index}
                                        {...slot}
                                        className="border-purple-200 bg-purple-50 text-purple-900 data-[active=true]:border-purple-500 data-[active=true]:ring-purple-200"
                                    />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'OTP input with custom purple styling.',
            },
        },
    },
};

// OTP with validation
export const WithValidation: Story = {
    render: () => {
        const [value, setValue] = useState('');
        const [isValid, setIsValid] = useState(true);
        const correctCode = '123456';

        const handleChange = (newValue: string) => {
            setValue(newValue);
            if (newValue.length === 6) {
                setIsValid(newValue === correctCode);
            } else {
                setIsValid(true);
            }
        };

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Enter verification code (123456)</Label>
                    <InputOTP
                        value={value}
                        onChange={handleChange}
                        maxLength={6}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.map((slot, index) => (
                                    <InputOTPSlot
                                        key={index}
                                        {...slot}
                                        className={
                                            value.length === 6 && !isValid
                                                ? 'border-red-500 bg-red-50 text-red-900'
                                                : ''
                                        }
                                    />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                {value.length === 6 && (
                    <div className={`text-sm ${isValid ? 'text-green-600' : 'text-red-600'}`}>
                        {isValid ? '✓ Code is correct!' : '✗ Code is incorrect'}
                    </div>
                )}
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'OTP input with validation and error states.',
            },
        },
    },
};

// OTP in card
export const InCard: Story = {
    render: () => {
        const [value, setValue] = useState('');

        return (
            <Card className="w-96">
                <CardHeader>
                    <CardTitle>Two-Factor Authentication</CardTitle>
                    <CardDescription>Enter the 6-digit code sent to your phone</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="otp">Verification Code</Label>
                        <InputOTP
                            value={value}
                            onChange={(value) => setValue(value)}
                            maxLength={6}
                            render={({ slots }) => (
                                <InputOTPGroup>
                                    {slots.map((slot, index) => (
                                        <InputOTPSlot key={index} {...slot} />
                                    ))}
                                </InputOTPGroup>
                            )}
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button className="flex-1" disabled={value.length !== 6}>
                            Verify
                        </Button>
                        <Button variant="outline">Resend Code</Button>
                    </div>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'OTP input integrated in a card layout with verification flow.',
            },
        },
    },
};

// OTP with auto-submit
export const WithAutoSubmit: Story = {
    render: () => {
        const [value, setValue] = useState('');
        const [isSubmitting, setIsSubmitting] = useState(false);

        const handleChange = (newValue: string) => {
            setValue(newValue);
            if (newValue.length === 6) {
                setIsSubmitting(true);
                // Simulate API call
                setTimeout(() => {
                    setIsSubmitting(false);
                    setValue('');
                }, 2000);
            }
        };

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="otp">Auto-submit OTP</Label>
                    <InputOTP
                        value={value}
                        onChange={handleChange}
                        maxLength={6}
                        disabled={isSubmitting}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
                {isSubmitting && <div className="text-sm text-blue-600">Verifying code...</div>}
                <div className="text-sm text-muted-foreground">
                    Entered: {value || 'No code entered'}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'OTP input with automatic submission when complete.',
            },
        },
    },
};

// OTP with different patterns
export const DifferentPatterns: Story = {
    render: () => {
        const [value1, setValue1] = useState('');
        const [value2, setValue2] = useState('');
        const [value3, setValue3] = useState('');

        return (
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label>4-digit code</Label>
                    <InputOTP
                        value={value1}
                        onChange={(value) => setValue1(value)}
                        maxLength={4}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>

                <div className="space-y-2">
                    <Label>6-digit code with separator</Label>
                    <InputOTP
                        value={value2}
                        onChange={(value) => setValue2(value)}
                        maxLength={6}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.slice(0, 3).map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                                <InputOTPSeparator />
                                {slots.slice(3).map((slot, index) => (
                                    <InputOTPSlot key={index + 3} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>

                <div className="space-y-2">
                    <Label>8-digit code with separator</Label>
                    <InputOTP
                        value={value3}
                        onChange={(value) => setValue3(value)}
                        maxLength={8}
                        render={({ slots }) => (
                            <InputOTPGroup>
                                {slots.slice(0, 4).map((slot, index) => (
                                    <InputOTPSlot key={index} {...slot} />
                                ))}
                                <InputOTPSeparator />
                                {slots.slice(4).map((slot, index) => (
                                    <InputOTPSlot key={index + 4} {...slot} />
                                ))}
                            </InputOTPGroup>
                        )}
                    />
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Different OTP patterns and configurations.',
            },
        },
    },
};
