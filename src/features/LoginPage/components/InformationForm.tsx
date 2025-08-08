'use client';

import FormWrapper from '@/components/ui/Form/FormProvider';

const InformationForm = () => {
    return (
        <FormWrapper className="max-w-md" onSubmit={() => {}}>
            <div className="w-full">
                <h1 className="flex justify-center text-center text-[24px] leading-[32px] font-medium text-[#26262B] mb-2">
                    Đăng nhập
                </h1>
                <div className="text-center text-[14px] leading-[20px] font-normal text-[#5D5E6C] mt-1">
                    Chung tay xây dựng tri thức, dẫn lối tương lai.
                </div>
            </div>
        </FormWrapper>
    );
};

export default InformationForm;
