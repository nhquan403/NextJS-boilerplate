import { zodResolver } from '@hookform/resolvers/zod';
import type { Meta, StoryObj } from '@storybook/react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../Button';
import { DatePicker, DateRangePicker } from '../DatePicker';
import FormItem from '../FormItem';
import { Input } from '../Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Select';
import { Form } from './index';

const meta: Meta<typeof Form> = {
    title: 'UI/Form',
    component: Form,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A form component built with react-hook-form for handling form state, validation, and submission. Includes form fields, validation, and error handling.',
            },
        },
    },

    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic form
interface FormData {
    name: string;
    password: string;
}

// Basic dropdown menu
export const Default: Story = {
    render: () => {
        const methods = useForm<FormData>({
            resolver: zodResolver(
                z.object({
                    name: z.string().min(1, { message: 'Username is required' }),
                    password: z.string().min(1, { message: 'Password is required' }),
                }),
            ),
            defaultValues: {
                name: '',
                password: '',
            },
        });

        const {
            handleSubmit,
            formState: { errors },
        } = methods;

        const onSubmit = handleSubmit((data: FormData) => {
            console.log(data);
        });

        return (
            <FormProvider {...methods}>
                <form onSubmit={onSubmit} className="grid grid-cols-12 gap-4">
                    <FormItem
                        label="Username"
                        name="name"
                        errors={errors}
                        render={({ onChange, value }) => (
                            <Input
                                placeholder="Enter username..."
                                onChange={onChange}
                                value={value}
                            />
                        )}
                    />
                    <FormItem
                        label="Password"
                        name="password"
                        errors={errors}
                        render={({ onChange, value }) => (
                            <Input
                                type="password"
                                placeholder="Enter password..."
                                onChange={onChange}
                                value={value}
                            />
                        )}
                    />
                    <FormItem
                        label="Confirm Password"
                        name="confirmPassword"
                        errors={errors}
                        render={({ onChange, value }) => (
                            <Input
                                type="password"
                                placeholder="Enter password..."
                                onChange={onChange}
                                value={value}
                            />
                        )}
                    />

                    <FormItem
                        label="Country"
                        name="country"
                        errors={errors}
                        render={({ onChange, value }) => (
                            <Select onValueChange={onChange} value={value}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select a country..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="us">United States</SelectItem>
                                    <SelectItem value="ca">Canada</SelectItem>
                                    <SelectItem value="uk">United Kingdom</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />

                    {/* <div className="col-span-6">
                        <Label htmlFor="country" className="text-transparent">
                            Country
                        </Label>
                        <div className="flex items-center gap-2">
                            <Controller
                                name="country"
                                render={({ field }) => <Checkbox {...field} />}
                            />
                            <Label htmlFor="country" className="mb-0">
                                Country
                            </Label>
                        </div>
                    </div> */}

                    <FormItem
                        label="Country"
                        name="country"
                        errors={errors}
                        render={({ field }) => <DatePicker {...field} />}
                    />

                    <FormItem
                        label="Country"
                        name="country"
                        errors={errors}
                        render={({ field }) => <DateRangePicker {...field} />}
                    />

                    <div className="col-span-12">
                        <Button type="submit" variant="dark" isFullWidth>
                            Submit
                        </Button>
                    </div>
                </form>
            </FormProvider>
        );
    },
};
