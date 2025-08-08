import { TooltipProvider } from '@/components/ui/Tooltip';
import { AuthProvider } from '@/providers/auth-provider';
import NProgressProvider from '@/providers/nprogress-provider';
import { ToastProvider } from '@/providers/toast-provider';
import { getCookies } from 'cookies-next';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'The IELTS Workshop - CRM',
    description: 'The IELTS Workshop - Chất lượng vàng trong luyện thi IELTS',
    openGraph: {
        title: 'The IELTS Workshop - CRM',
        description: 'The IELTS Workshop - Chất lượng vàng trong luyện thi IELTS',
        url: 'https://crm-tiw-dev.vercel.app/',
        siteName: 'The IELTS Workshop',
        images: [
            {
                url: 'https://crm-tiw-dev.vercel.app/images/login-img.png',
                width: 1200,
                height: 630,
                alt: 'Ảnh The IELTS Workshop',
            },
        ],
        locale: 'vi_VN',
        type: 'website',
    },
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const cookieStore = await getCookies({ cookies });
    const sessionToken = cookieStore?.session_token;

    return (
        <html lang="vi">
            <body className={`${inter.className} antialiased`}>
                <ToastProvider>
                    <TooltipProvider>
                        <AuthProvider sessionToken={sessionToken}>
                            <main>{children}</main>
                            <NProgressProvider />
                        </AuthProvider>
                    </TooltipProvider>
                </ToastProvider>
            </body>
        </html>
    );
}
