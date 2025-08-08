import type { Meta, StoryObj } from '@storybook/react';
import { Bar, CartesianGrid, Cell, Line, Pie, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from './index';

const meta: Meta<typeof ChartContainer> = {
    title: 'UI/Chart',
    component: ChartContainer,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A chart component for data visualization. Built with Recharts for powerful and flexible charting capabilities.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data
const lineChartData = [
    { name: 'Jan', sales: 400, profit: 240 },
    { name: 'Feb', sales: 300, profit: 139 },
    { name: 'Mar', sales: 200, profit: 980 },
    { name: 'Apr', sales: 278, profit: 390 },
    { name: 'May', sales: 189, profit: 480 },
    { name: 'Jun', sales: 239, profit: 380 },
];

const barChartData = [
    { name: 'Product A', sales: 400, profit: 240 },
    { name: 'Product B', sales: 300, profit: 139 },
    { name: 'Product C', sales: 200, profit: 980 },
    { name: 'Product D', sales: 278, profit: 390 },
    { name: 'Product E', sales: 189, profit: 480 },
];

const pieChartData = [
    { name: 'Desktop', value: 400, color: '#0088FE' },
    { name: 'Mobile', value: 300, color: '#00C49F' },
    { name: 'Tablet', value: 200, color: '#FFBB28' },
    { name: 'Other', value: 100, color: '#FF8042' },
];

// Chart configuration
const chartConfig = {
    sales: {
        label: 'Sales',
        color: '#0088FE',
    },
    profit: {
        label: 'Profit',
        color: '#00C49F',
    },
};

// Line chart
export const LineChart: Story = {
    render: () => (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
                <CardDescription>Monthly sales and profit data</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <Line data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line type="monotone" dataKey="sales" stroke="#0088FE" strokeWidth={2} />
                        <Line type="monotone" dataKey="profit" stroke="#00C49F" strokeWidth={2} />
                    </Line>
                </ChartContainer>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Line chart showing sales and profit trends over time.',
            },
        },
    },
};

// Bar chart
export const BarChart: Story = {
    render: () => (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Product Performance</CardTitle>
                <CardDescription>Sales and profit by product</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <Bar data={barChartData} dataKey="sales">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar dataKey="sales" fill="#0088FE" />
                        <Bar dataKey="profit" fill="#00C49F" />
                    </Bar>
                </ChartContainer>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Bar chart comparing sales and profit across different products.',
            },
        },
    },
};

// Pie chart
export const PieChart: Story = {
    render: () => (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Device Usage</CardTitle>
                <CardDescription>Traffic by device type</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={{
                        Desktop: { label: 'Desktop', color: '#0088FE' },
                        Mobile: { label: 'Mobile', color: '#00C49F' },
                        Tablet: { label: 'Tablet', color: '#FFBB28' },
                        Other: { label: 'Other', color: '#FF8042' },
                    }}
                >
                    <Pie data={pieChartData} dataKey="value">
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Pie data={pieChartData} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                            {pieChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </Pie>
                </ChartContainer>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Pie chart showing device usage distribution.',
            },
        },
    },
};

// Area chart
export const AreaChart: Story = {
    render: () => (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Revenue Growth</CardTitle>
                <CardDescription>Monthly revenue trends</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <Line data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="#0088FE"
                            strokeWidth={2}
                            fill="#0088FE"
                            fillOpacity={0.3}
                        />
                    </Line>
                </ChartContainer>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Area chart showing revenue growth with filled area.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Card className="w-full max-w-2xl border-2 border-purple-200">
            <CardHeader className="bg-purple-50">
                <CardTitle className="text-purple-800">Custom Styled Chart</CardTitle>
                <CardDescription className="text-purple-600">
                    Chart with custom purple styling
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={{
                        sales: {
                            label: 'Sales',
                            color: '#8B5CF6',
                        },
                        profit: {
                            label: 'Profit',
                            color: '#A855F7',
                        },
                    }}
                    className="[&_.recharts-cartesian-axis-tick_text]:fill-purple-600 [&_.recharts-cartesian-grid_line]:stroke-purple-200"
                >
                    <Line data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line type="monotone" dataKey="sales" stroke="#8B5CF6" strokeWidth={3} />
                        <Line type="monotone" dataKey="profit" stroke="#A855F7" strokeWidth={3} />
                    </Line>
                </ChartContainer>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Chart with custom purple styling and enhanced visual design.',
            },
        },
    },
};

// Responsive chart
export const ResponsiveChart: Story = {
    render: () => (
        <div className="w-full space-y-4">
            <Card className="w-full">
                <CardHeader>
                    <CardTitle>Responsive Chart</CardTitle>
                    <CardDescription>This chart adapts to different screen sizes</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig}>
                        <ResponsiveContainer width="100%" height={300}>
                            <Line data={lineChartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <ChartLegend content={<ChartLegendContent />} />
                                <Line
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#0088FE"
                                    strokeWidth={2}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="profit"
                                    stroke="#00C49F"
                                    strokeWidth={2}
                                />
                            </Line>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Responsive chart that adapts to container size.',
            },
        },
    },
};

// Multiple charts
export const MultipleCharts: Story = {
    render: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
            <Card>
                <CardHeader>
                    <CardTitle>Sales Trend</CardTitle>
                    <CardDescription>Monthly sales data</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig}>
                        <Line data={lineChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Line
                                type="monotone"
                                dataKey="sales"
                                stroke="#0088FE"
                                strokeWidth={2}
                            />
                        </Line>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Product Comparison</CardTitle>
                    <CardDescription>Sales by product</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig}>
                        <Line data={barChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="sales" fill="#0088FE" />
                        </Line>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple charts in a responsive grid layout.',
            },
        },
    },
};

// Chart with custom tooltip
export const CustomTooltip: Story = {
    render: () => (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Custom Tooltip</CardTitle>
                <CardDescription>Chart with enhanced tooltip</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <Line data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    className="bg-purple-50 border-purple-200"
                                    labelClassName="text-purple-800"
                                />
                            }
                        />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line type="monotone" dataKey="sales" stroke="#0088FE" strokeWidth={2} />
                        <Line type="monotone" dataKey="profit" stroke="#00C49F" strokeWidth={2} />
                    </Line>
                </ChartContainer>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Chart with custom styled tooltip.',
            },
        },
    },
};
