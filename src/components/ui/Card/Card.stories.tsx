import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CardAction } from './index';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Heart, Share, MessageCircle, Eye } from 'lucide-react';

const meta: Meta<typeof Card> = {
    title: 'UI/Card',
    component: Card,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A flexible card component with header, content, and footer sections. Perfect for displaying content in a structured layout.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        className: {
            control: { type: 'text' },
            description: 'Additional CSS classes',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic card
export const Default: Story = {
    render: () => (
        <Card className="w-[350px]">
            <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
                <p>This is the main content of the card.</p>
            </CardContent>
            <CardFooter>
                <Button>Action</Button>
            </CardFooter>
        </Card>
    ),
};

// Card with action
export const WithAction: Story = {
    render: () => (
        <Card className="w-[350px]">
            <CardHeader>
                <CardTitle>Card with Action</CardTitle>
                <CardDescription>This card has an action button in the header</CardDescription>
                <CardAction>
                    <Button variant="outline" size="sm">
                        Action
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent>
                <p>Content with action button in the header area.</p>
            </CardContent>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Card with an action button positioned in the header using CardAction component.',
            },
        },
    },
};

// Product card
export const ProductCard: Story = {
    render: () => (
        <Card className="w-[300px]">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Premium Widget</CardTitle>
                        <CardDescription>High-quality product</CardDescription>
                    </div>
                    <Badge variant="secondary">$99.99</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="aspect-video bg-muted rounded-md mb-4 flex items-center justify-center">
                    <span className="text-muted-foreground">Product Image</span>
                </div>
                <p className="text-sm text-muted-foreground">
                    This is a premium widget with amazing features and great quality.
                </p>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button>Add to Cart</Button>
                <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A product card example with image placeholder, pricing, and action buttons.',
            },
        },
    },
};

// User profile card
export const UserProfileCard: Story = {
    render: () => (
        <Card className="w-[300px]">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle>John Doe</CardTitle>
                        <CardDescription>Software Engineer</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">
                    Passionate developer with 5+ years of experience in React and TypeScript.
                </p>
            </CardContent>
            <CardFooter className="flex gap-2">
                <Button variant="outline" size="sm">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Message
                </Button>
                <Button variant="outline" size="sm">
                    <Share className="h-4 w-4 mr-1" />
                    Share
                </Button>
            </CardFooter>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A user profile card with avatar, information, and social actions.',
            },
        },
    },
};

// Blog post card
export const BlogPostCard: Story = {
    render: () => (
        <Card className="w-[400px]">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Getting Started with React</CardTitle>
                        <CardDescription>Learn the basics of React development</CardDescription>
                    </div>
                    <Badge>Beginner</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="aspect-video bg-muted rounded-md mb-4 flex items-center justify-center">
                    <span className="text-muted-foreground">Blog Image</span>
                </div>
                <p className="text-sm text-muted-foreground">
                    React is a JavaScript library for building user interfaces. In this post, we'll explore the fundamentals...
                </p>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        1.2k views
                    </span>
                    <span>5 min read</span>
                </div>
                <Button size="sm">Read More</Button>
            </CardFooter>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A blog post card with image, metadata, and engagement metrics.',
            },
        },
    },
};

// Settings card
export const SettingsCard: Story = {
    render: () => (
        <Card className="w-[350px]">
            <CardHeader>
                <CardTitle>Account Settings</CardTitle>
                <CardDescription>Manage your account preferences and security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive email updates</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">Enhanced security</p>
                    </div>
                    <Button variant="outline" size="sm">Enable</Button>
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Privacy Settings</p>
                        <p className="text-sm text-muted-foreground">Control your data</p>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full">Save Changes</Button>
            </CardFooter>
        </Card>
    ),
    parameters: {
        docs: {
            description: {
                story: 'A settings card with multiple configuration options and actions.',
            },
        },
    },
};

// Card grid
export const CardGrid: Story = {
    render: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-6xl">
            <Card>
                <CardHeader>
                    <CardTitle>Card 1</CardTitle>
                    <CardDescription>First card in the grid</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Content for the first card.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Card 2</CardTitle>
                    <CardDescription>Second card in the grid</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Content for the second card.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Card 3</CardTitle>
                    <CardDescription>Third card in the grid</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Content for the third card.</p>
                </CardContent>
            </Card>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple cards arranged in a responsive grid layout.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="space-y-4">
            <Card className="w-[350px] bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <CardHeader>
                    <CardTitle className="text-purple-900">Gradient Card</CardTitle>
                    <CardDescription>Card with gradient background</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>This card has a custom gradient background.</p>
                </CardContent>
            </Card>
            <Card className="w-[350px] rounded-2xl shadow-lg border-0 bg-white">
                <CardHeader>
                    <CardTitle>Rounded Card</CardTitle>
                    <CardDescription>Card with custom border radius</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>This card has enhanced border radius and shadow.</p>
                </CardContent>
            </Card>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Cards with custom styling using Tailwind CSS classes.',
            },
        },
    },
}; 