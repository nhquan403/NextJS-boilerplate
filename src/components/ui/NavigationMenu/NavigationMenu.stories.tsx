import type { Meta, StoryObj } from '@storybook/react';
import { FileText, Heart, Home, Search, Settings, Star, User, Zap } from 'lucide-react';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from './index';

const meta: Meta<typeof NavigationMenu> = {
    title: 'UI/NavigationMenu',
    component: NavigationMenu,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A navigation menu component for site navigation with dropdown content. Built with Radix UI NavigationMenu primitive.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic navigation menu
export const Default: Story = {
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid gap-3 p-4 w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                            <li className="row-span-3">
                                <NavigationMenuLink asChild>
                                    <a
                                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                                        href="/"
                                    >
                                        <Home className="h-6 w-6" />
                                        <div className="mb-2 mt-4 text-lg font-medium">
                                            Introduction
                                        </div>
                                        <p className="text-sm leading-tight text-muted-foreground">
                                            Build high-quality, accessible design systems and web
                                            apps.
                                        </p>
                                    </a>
                                </NavigationMenuLink>
                            </li>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/docs"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Documentation
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Learn how to use our components and build amazing
                                        applications.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/components"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Components
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Explore our collection of reusable components.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/examples"
                                >
                                    <div className="text-sm font-medium leading-none">Examples</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        See how to implement common patterns and layouts.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/components/accordion"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Accordion
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Collapsible content sections for organizing information.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/components/alert-dialog"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Alert Dialog
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        A modal dialog that interrupts the user workflow.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/components/avatar"
                                >
                                    <div className="text-sm font-medium leading-none">Avatar</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        An image element with a fallback for representing the user.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/components/button"
                                >
                                    <div className="text-sm font-medium leading-none">Button</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Displays a button or a component that looks like a button.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/blog"
                                >
                                    <div className="text-sm font-medium leading-none">Blog</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Read our latest articles and tutorials.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/tutorials"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Tutorials
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Step-by-step guides to help you get started.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/community"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Community
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Connect with other developers and share your work.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/support"
                                >
                                    <div className="text-sm font-medium leading-none">Support</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Get help from our team and community.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        About
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuViewport />
        </NavigationMenu>
    ),
};

// E-commerce navigation menu
export const EcommerceNavigation: Story = {
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid gap-3 p-4 w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                            <li className="row-span-3">
                                <NavigationMenuLink asChild>
                                    <a
                                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                                        href="/electronics"
                                    >
                                        <Zap className="h-6 w-6" />
                                        <div className="mb-2 mt-4 text-lg font-medium">
                                            Electronics
                                        </div>
                                        <p className="text-sm leading-tight text-muted-foreground">
                                            Latest gadgets and electronic devices.
                                        </p>
                                    </a>
                                </NavigationMenuLink>
                            </li>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/clothing"
                                >
                                    <div className="text-sm font-medium leading-none">Clothing</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Fashion and apparel for all seasons.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/home"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Home & Garden
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Everything for your home and outdoor space.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/sports"
                                >
                                    <div className="text-sm font-medium leading-none">Sports</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Equipment and gear for all sports activities.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Deals</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/flash-sale"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Flash Sale
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Limited time offers with huge discounts.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/clearance"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Clearance
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        End of season items at reduced prices.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/bundle-deals"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Bundle Deals
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Save more when you buy multiple items together.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    href="/student-discount"
                                >
                                    <div className="text-sm font-medium leading-none">
                                        Student Discount
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        Special offers for students and educators.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        <Search className="mr-2 h-4 w-4" />
                        Search
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        <User className="mr-2 h-4 w-4" />
                        Account
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuViewport />
        </NavigationMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'E-commerce navigation menu with categories and deals.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <NavigationMenu className="border-purple-200 bg-purple-50">
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-purple-700 hover:bg-purple-100">
                        Custom Menu
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="border-purple-200 bg-purple-50">
                        <ul className="grid gap-3 p-4 w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                            <li className="row-span-3">
                                <NavigationMenuLink asChild>
                                    <a
                                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-purple-100 to-purple-200 p-6 no-underline outline-none focus:shadow-md"
                                        href="/featured"
                                    >
                                        <Star className="h-6 w-6 text-purple-600" />
                                        <div className="mb-2 mt-4 text-lg font-medium text-purple-800">
                                            Featured
                                        </div>
                                        <p className="text-sm leading-tight text-purple-600">
                                            Our most popular and trending items.
                                        </p>
                                    </a>
                                </NavigationMenuLink>
                            </li>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-purple-100 hover:text-purple-800 focus:bg-purple-100 focus:text-purple-800"
                                    href="/favorites"
                                >
                                    <div className="text-sm font-medium leading-none text-purple-800">
                                        Favorites
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-purple-600">
                                        Your saved and favorite items.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-purple-100 hover:text-purple-800 focus:bg-purple-100 focus:text-purple-800"
                                    href="/recent"
                                >
                                    <div className="text-sm font-medium leading-none text-purple-800">
                                        Recent
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-purple-600">
                                        Recently viewed and accessed content.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink asChild>
                                <a
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-purple-100 hover:text-purple-800 focus:bg-purple-100 focus:text-purple-800"
                                    href="/trending"
                                >
                                    <div className="text-sm font-medium leading-none text-purple-800">
                                        Trending
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-purple-600">
                                        What's popular and trending right now.
                                    </p>
                                </a>
                            </NavigationMenuLink>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-purple-50 px-4 py-2 text-sm font-medium transition-colors hover:bg-purple-100 hover:text-purple-800 focus:bg-purple-100 focus:text-purple-800 focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-purple-100/50 data-[state=open]:bg-purple-100/50">
                        <Heart className="mr-2 h-4 w-4" />
                        Custom Link
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuViewport />
        </NavigationMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Navigation menu with custom purple styling and themed content.',
            },
        },
    },
};

// Simple navigation menu
export const SimpleNavigation: Story = {
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        <Home className="mr-2 h-4 w-4" />
                        Home
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        <FileText className="mr-2 h-4 w-4" />
                        Documentation
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                        <User className="mr-2 h-4 w-4" />
                        Profile
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Simple navigation menu with basic links and icons.',
            },
        },
    },
};
