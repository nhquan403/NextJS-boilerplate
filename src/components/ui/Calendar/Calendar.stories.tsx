import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Calendar } from './index';

const meta: Meta<typeof Calendar> = {
    title: 'UI/Calendar',
    component: Calendar,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A calendar component for date selection. Built with react-day-picker for accessibility and flexibility.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        mode: {
            control: { type: 'select' },
            options: ['single', 'multiple', 'range'],
            description: 'The selection mode for the calendar',
        },
        showOutsideDays: {
            control: { type: 'boolean' },
            description: 'Whether to show days outside the current month',
        },
        captionLayout: {
            control: { type: 'select' },
            options: ['label', 'buttons', 'dropdown'],
            description: 'The layout for the month/year navigation',
        },
    },
    args: {
        mode: 'single',
        showOutsideDays: true,
        captionLayout: 'label',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic calendar
export const Default: Story = {
    render: () => (
        <Card className="w-fit">
            <CardHeader>
                <CardTitle>Calendar</CardTitle>
                <CardDescription>Select a date from the calendar.</CardDescription>
            </CardHeader>
            <CardContent>
                <Calendar />
            </CardContent>
        </Card>
    ),
};

// Single date selection
export const SingleSelection: Story = {
    render: () => {
        const [date, setDate] = useState<Date>();

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Single Date Selection</CardTitle>
                    <CardDescription>
                        Selected: {date ? date.toLocaleDateString() : 'No date selected'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar mode="single" selected={date} onSelect={setDate} />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with single date selection and state management.',
            },
        },
    },
};

// Multiple date selection
export const MultipleSelection: Story = {
    render: () => {
        const [dates, setDates] = useState<Date[]>();

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Multiple Date Selection</CardTitle>
                    <CardDescription>
                        Selected: {dates ? `${dates.length} dates` : 'No dates selected'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar mode="multiple" selected={dates} onSelect={setDates} />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with multiple date selection.',
            },
        },
    },
};

// Date range selection
export const RangeSelection: Story = {
    render: () => {
        const [date, setDate] = useState<{ from: Date; to: Date | undefined }>();

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Date Range Selection</CardTitle>
                    <CardDescription>
                        {date?.from ? (
                            date.to ? (
                                <>
                                    From: {date.from.toLocaleDateString()} - To:{' '}
                                    {date.to.toLocaleDateString()}
                                </>
                            ) : (
                                <>From: {date.from.toLocaleDateString()}</>
                            )
                        ) : (
                            'No date range selected'
                        )}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar mode="range" selected={date} onSelect={setDate} />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with date range selection.',
            },
        },
    },
};

// With disabled dates
export const WithDisabledDates: Story = {
    render: () => {
        const [date, setDate] = useState<Date>();

        // Disable weekends and past dates
        const disabledDays = [
            { before: new Date() },
            { dayOfWeek: [0, 6] }, // Sunday and Saturday
        ];

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Calendar with Disabled Dates</CardTitle>
                    <CardDescription>Weekends and past dates are disabled.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={disabledDays}
                    />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with disabled dates (weekends and past dates).',
            },
        },
    },
};

// With custom styling
export const CustomStyling: Story = {
    render: () => {
        const [date, setDate] = useState<Date>();

        return (
            <Card className="w-fit border-2 border-purple-200">
                <CardHeader className="bg-purple-50">
                    <CardTitle className="text-purple-800">Custom Styled Calendar</CardTitle>
                    <CardDescription className="text-purple-600">
                        Calendar with custom purple styling.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="[&_.rdp-button]:hover:bg-purple-100 [&_.rdp-button_selected]:bg-purple-600 [&_.rdp-button_selected]:text-white"
                    />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with custom purple styling and hover effects.',
            },
        },
    },
};

// With dropdown navigation
export const DropdownNavigation: Story = {
    render: () => {
        const [date, setDate] = useState<Date>();

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Calendar with Dropdown Navigation</CardTitle>
                    <CardDescription>Use dropdowns to navigate months and years.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        captionLayout="dropdown"
                    />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with dropdown navigation for months and years.',
            },
        },
    },
};

// With button navigation
export const ButtonNavigation: Story = {
    render: () => {
        const [date, setDate] = useState<Date>();

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Calendar with Button Navigation</CardTitle>
                    <CardDescription>Use buttons to navigate months and years.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        captionLayout="buttons"
                    />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with button navigation for months and years.',
            },
        },
    },
};

// Without outside days
export const WithoutOutsideDays: Story = {
    render: () => {
        const [date, setDate] = useState<Date>();

        return (
            <Card className="w-fit">
                <CardHeader>
                    <CardTitle>Calendar without Outside Days</CardTitle>
                    <CardDescription>Days from other months are hidden.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        showOutsideDays={false}
                    />
                </CardContent>
            </Card>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Calendar with outside days hidden.',
            },
        },
    },
};
