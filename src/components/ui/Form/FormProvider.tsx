'use client';

import { cn } from '@/lib/utils';
import * as React from 'react';
import {
    DefaultValues,
    FieldValues,
    FormProvider,
    SubmitHandler,
    UseFormReturn,
    useForm,
} from 'react-hook-form';
import { Button } from '../Button';

interface CustomFormProps<T extends FieldValues> {
    defaultValues?: T;
    onSubmit: SubmitHandler<T>;
    children: React.ReactNode;
    className?: string;
    submitText?: string;
    form?: UseFormReturn<T>;
    buttonSubmit?: React.ReactNode;
}

export function FormWrapper<T extends FieldValues>({
    defaultValues,
    onSubmit,
    children,
    className,
    submitText = 'Submit',
    buttonSubmit,
    form: formProp,
}: CustomFormProps<T>) {
    const methods =
        formProp ||
        useForm<T>({
            defaultValues: defaultValues as DefaultValues<T>,
        });

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className={cn('space-y-6', className)}>
                {children}
                {buttonSubmit ?? <Button type="submit">{submitText}</Button>}
            </form>
        </FormProvider>
    );
}

export default FormWrapper;
