import type { Meta, StoryObj } from '@storybook/react';
import { ArrowUpDown, Edit, Eye, Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from './index';

const meta: Meta<typeof Table> = {
    title: 'UI/Table',
    component: Table,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A table component for displaying structured data. Built with proper styling and accessibility features.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic table
export const Default: Story = {
    render: () => (
        <Table>
            <TableCaption>A list of your recent invoices.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell className="font-medium">INV001</TableCell>
                    <TableCell>Paid</TableCell>
                    <TableCell>Credit Card</TableCell>
                    <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">INV002</TableCell>
                    <TableCell>Pending</TableCell>
                    <TableCell>PayPal</TableCell>
                    <TableCell className="text-right">$150.00</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">INV003</TableCell>
                    <TableCell>Unpaid</TableCell>
                    <TableCell>Bank Transfer</TableCell>
                    <TableCell className="text-right">$350.00</TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
};

// With badges
export const WithBadges: Story = {
    render: () => (
        <Table>
            <TableCaption>User status and roles.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Role</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell className="font-medium">John Doe</TableCell>
                    <TableCell>john@example.com</TableCell>
                    <TableCell>
                        <Badge variant="default">Active</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant="secondary">Admin</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Jane Smith</TableCell>
                    <TableCell>jane@example.com</TableCell>
                    <TableCell>
                        <Badge variant="secondary">Inactive</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant="outline">User</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Bob Johnson</TableCell>
                    <TableCell>bob@example.com</TableCell>
                    <TableCell>
                        <Badge variant="destructive">Suspended</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant="outline">Moderator</Badge>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with badges for status and role indicators.',
            },
        },
    },
};

// With avatars
export const WithAvatars: Story = {
    render: () => (
        <Table>
            <TableCaption>Team members and their details.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">John Doe</div>
                                <div className="text-sm text-muted-foreground">@johndoe</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>john@example.com</TableCell>
                    <TableCell>Engineering</TableCell>
                    <TableCell>
                        <Badge variant="default">Online</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>JS</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">Jane Smith</div>
                                <div className="text-sm text-muted-foreground">@janesmith</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>jane@example.com</TableCell>
                    <TableCell>Design</TableCell>
                    <TableCell>
                        <Badge variant="secondary">Away</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>BJ</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">Bob Johnson</div>
                                <div className="text-sm text-muted-foreground">@bobjohnson</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>bob@example.com</TableCell>
                    <TableCell>Marketing</TableCell>
                    <TableCell>
                        <Badge variant="destructive">Offline</Badge>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with avatars and user information.',
            },
        },
    },
};

// With actions
export const WithActions: Story = {
    render: () => (
        <Table>
            <TableCaption>Products with action buttons.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell className="font-medium">Laptop Pro</TableCell>
                    <TableCell>Electronics</TableCell>
                    <TableCell>$1,299.00</TableCell>
                    <TableCell>
                        <Badge variant="default">In Stock</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Wireless Mouse</TableCell>
                    <TableCell>Accessories</TableCell>
                    <TableCell>$29.99</TableCell>
                    <TableCell>
                        <Badge variant="secondary">Low Stock</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Mechanical Keyboard</TableCell>
                    <TableCell>Accessories</TableCell>
                    <TableCell>$149.99</TableCell>
                    <TableCell>
                        <Badge variant="destructive">Out of Stock</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with action buttons for each row.',
            },
        },
    },
};

// With checkboxes
export const WithCheckboxes: Story = {
    render: () => (
        <Table>
            <TableCaption>Selectable items with checkboxes.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-12">
                        <Checkbox />
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell>
                        <Checkbox />
                    </TableCell>
                    <TableCell className="font-medium">John Doe</TableCell>
                    <TableCell>john@example.com</TableCell>
                    <TableCell>Admin</TableCell>
                    <TableCell>
                        <Badge variant="default">Active</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <Checkbox />
                    </TableCell>
                    <TableCell className="font-medium">Jane Smith</TableCell>
                    <TableCell>jane@example.com</TableCell>
                    <TableCell>User</TableCell>
                    <TableCell>
                        <Badge variant="secondary">Inactive</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>
                        <Checkbox />
                    </TableCell>
                    <TableCell className="font-medium">Bob Johnson</TableCell>
                    <TableCell>bob@example.com</TableCell>
                    <TableCell>Moderator</TableCell>
                    <TableCell>
                        <Badge variant="destructive">Suspended</Badge>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with checkboxes for row selection.',
            },
        },
    },
};

// With footer
export const WithFooter: Story = {
    render: () => (
        <Table>
            <TableCaption>Sales data with totals.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell className="font-medium">Laptop Pro</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>$1,299.00</TableCell>
                    <TableCell className="text-right">$2,598.00</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Wireless Mouse</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>$29.99</TableCell>
                    <TableCell className="text-right">$149.95</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Mechanical Keyboard</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>$149.99</TableCell>
                    <TableCell className="text-right">$149.99</TableCell>
                </TableRow>
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={3} className="text-right font-medium">
                        Total
                    </TableCell>
                    <TableCell className="text-right font-medium">$2,897.94</TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with footer showing totals.',
            },
        },
    },
};

// Sortable headers
export const SortableHeaders: Story = {
    render: () => (
        <Table>
            <TableCaption>Sortable data table.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>
                        <Button variant="ghost" className="h-auto p-0 font-medium">
                            Name
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" className="h-auto p-0 font-medium">
                            Email
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" className="h-auto p-0 font-medium">
                            Role
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button variant="ghost" className="h-auto p-0 font-medium">
                            Status
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell className="font-medium">John Doe</TableCell>
                    <TableCell>john@example.com</TableCell>
                    <TableCell>Admin</TableCell>
                    <TableCell>
                        <Badge variant="default">Active</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Jane Smith</TableCell>
                    <TableCell>jane@example.com</TableCell>
                    <TableCell>User</TableCell>
                    <TableCell>
                        <Badge variant="secondary">Inactive</Badge>
                    </TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Bob Johnson</TableCell>
                    <TableCell>bob@example.com</TableCell>
                    <TableCell>Moderator</TableCell>
                    <TableCell>
                        <Badge variant="destructive">Suspended</Badge>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with sortable column headers.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <Table className="border rounded-lg">
            <TableCaption className="text-base font-medium">Custom styled table</TableCaption>
            <TableHeader>
                <TableRow className="bg-muted/50">
                    <TableHead className="text-primary font-bold">Name</TableHead>
                    <TableHead className="text-primary font-bold">Department</TableHead>
                    <TableHead className="text-primary font-bold">Salary</TableHead>
                    <TableHead className="text-primary font-bold">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow className="hover:bg-blue-50">
                    <TableCell className="font-medium">John Doe</TableCell>
                    <TableCell>Engineering</TableCell>
                    <TableCell>$85,000</TableCell>
                    <TableCell>
                        <Badge variant="default" className="bg-green-500">
                            Full-time
                        </Badge>
                    </TableCell>
                </TableRow>
                <TableRow className="hover:bg-green-50">
                    <TableCell className="font-medium">Jane Smith</TableCell>
                    <TableCell>Design</TableCell>
                    <TableCell>$75,000</TableCell>
                    <TableCell>
                        <Badge variant="secondary" className="bg-blue-500 text-white">
                            Part-time
                        </Badge>
                    </TableCell>
                </TableRow>
                <TableRow className="hover:bg-yellow-50">
                    <TableCell className="font-medium">Bob Johnson</TableCell>
                    <TableCell>Marketing</TableCell>
                    <TableCell>$65,000</TableCell>
                    <TableCell>
                        <Badge variant="outline" className="border-orange-500 text-orange-600">
                            Contract
                        </Badge>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Table with custom styling and hover effects.',
            },
        },
    },
};
