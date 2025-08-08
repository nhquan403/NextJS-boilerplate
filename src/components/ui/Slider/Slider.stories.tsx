import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Label } from '../Label';
import { Slider } from './index';

const meta: Meta<typeof Slider> = {
    title: 'UI/Slider',
    component: Slider,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A slider component for selecting values within a range. Built with Radix UI Slider primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic slider
export const Default: Story = {
    render: () => {
        const [value, setValue] = useState([50]);

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Volume</Label>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        max={100}
                        step={1}
                        className="w-[60%]"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Value: {value[0]}
                </div>
            </div>
        );
    },
};

// Range slider
export const Range: Story = {
    render: () => {
        const [value, setValue] = useState([20, 80]);

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Price Range</Label>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        max={100}
                        step={1}
                        className="w-[60%]"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Range: ${value[0]} - ${value[1]}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Range slider with two thumbs for selecting a range of values.',
            },
        },
    },
};

// Slider with steps
export const WithSteps: Story = {
    render: () => {
        const [value, setValue] = useState([3]);

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Rating</Label>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        max={5}
                        min={1}
                        step={1}
                        className="w-[60%]"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Rating: {value[0]}/5
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Slider with discrete steps for rating selection.',
            },
        },
    },
};

// Multiple sliders
export const MultipleSliders: Story = {
    render: () => {
        const [volume, setVolume] = useState([50]);
        const [brightness, setBrightness] = useState([75]);
        const [contrast, setContrast] = useState([60]);

        return (
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label>Volume</Label>
                    <Slider
                        value={volume}
                        onValueChange={setVolume}
                        max={100}
                        step={1}
                        className="w-[60%]"
                    />
                    <div className="text-sm text-muted-foreground">
                        Volume: {volume[0]}%
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Brightness</Label>
                    <Slider
                        value={brightness}
                        onValueChange={setBrightness}
                        max={100}
                        step={1}
                        className="w-[60%]"
                    />
                    <div className="text-sm text-muted-foreground">
                        Brightness: {brightness[0]}%
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Contrast</Label>
                    <Slider
                        value={contrast}
                        onValueChange={setContrast}
                        max={100}
                        step={1}
                        className="w-[60%]"
                    />
                    <div className="text-sm text-muted-foreground">
                        Contrast: {contrast[0]}%
                    </div>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Multiple sliders for different settings.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => {
        const [value, setValue] = useState([70]);

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Custom Styled Slider</Label>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        max={100}
                        step={1}
                        className="w-[60%] [&>div]:bg-purple-200 [&>div>div]:bg-purple-600 [&>div>div+div]:border-purple-600 [&>div>div+div]:bg-purple-50"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Value: {value[0]}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Slider with custom purple styling.',
            },
        },
    },
};

// Slider in card
export const InCard: Story = {
    render: () => {
        const [value, setValue] = useState([25]);

        return (
            <Card className="w-[400px]">
                <CardHeader>
                    <CardTitle>Audio Settings</CardTitle>
                    <CardDescription>
                        Adjust the audio output settings.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label>Master Volume</Label>
                        <Slider
                            value={value}
                            onValueChange={setValue}
                            max={100}
                            step={1}
                        />
                        <div className="text-sm text-muted-foreground">
                            Volume: {value[0]}%
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Bass</Label>
                        <Slider
                            defaultValue={[50]}
                            max={100}
                            step={1}
                        />
                        <div className="text-sm text-muted-foreground">
                            Bass: 50%
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Treble</Label>
                        <Slider
                            defaultValue={[60]}
                            max={100}
                            step={1}
                        />
                        <div className="text-sm text-muted-foreground">
                            Treble: 60%
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Slider integrated in a card layout with audio settings.',
            },
        },
    },
};

// Disabled slider
export const Disabled: Story = {
    render: () => {
        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Disabled Slider</Label>
                    <Slider
                        defaultValue={[30]}
                        max={100}
                        step={1}
                        disabled
                        className="w-[60%]"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    This slider is disabled and cannot be interacted with.
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Disabled slider that cannot be interacted with.',
            },
        },
    },
};

// Vertical slider
export const Vertical: Story = {
    render: () => {
        const [value, setValue] = useState([50]);

        return (
            <div className="flex items-center gap-8">
                <div className="space-y-2">
                    <Label>Vertical Slider</Label>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        max={100}
                        step={1}
                        orientation="vertical"
                        className="h-[200px]"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Value: {value[0]}
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Vertical slider for special use cases.',
            },
        },
    },
};

// Slider with custom range
export const CustomRange: Story = {
    render: () => {
        const [value, setValue] = useState([25]);

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Temperature (°C)</Label>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        min={-20}
                        max={40}
                        step={1}
                        className="w-[60%]"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Temperature: {value[0]}°C
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Slider with custom minimum and maximum values.',
            },
        },
    },
}; 