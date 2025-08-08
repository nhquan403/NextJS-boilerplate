import { ErrorMessage } from '@hookform/error-message';
import { Controller, ControllerRenderProps, FieldErrors, FieldValues } from 'react-hook-form';
import { Label } from '../Label';

interface IFormItem {
    label: string;
    name: string;
    required?: boolean;
    errors?: FieldErrors<any>;
    render: (field: ControllerRenderProps<FieldValues, string>) => React.ReactElement;
}

const FormItem = ({ label, name, required, errors, render }: IFormItem) => {
    return (
        <div className="col-span-6">
            <Label htmlFor={name}>
                {label} {required && <span className="text-red-500">*</span>}
            </Label>
            <Controller name={name} render={({ field }) => render(field)} />
            <ErrorMessage
                errors={errors}
                name={name}
                render={({ message }) => <p className="text-red-500 text-[14px]">{message}</p>}
            />
        </div>
    );
};

export default FormItem;
