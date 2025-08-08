'use client';

import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const ErrorPage = () => (
    <main className="h-full flex flex-col space-y-4 items-center justify-center text-muted-foreground py-32">
        <div>Có lỗi xảy ra!</div>
        <Button aria-label="back-home" className="bg-gray-300 text-gray-800" asChild>
            <Link href="/">Quay lại trang chủ</Link>
        </Button>
    </main>
);

export default ErrorPage;
