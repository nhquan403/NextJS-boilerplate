import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
// import { siteConfig } from './configs';

// const privatePaths = [
//     siteConfig.paths.account(),
//     siteConfig.paths.personalInformation(),
//     siteConfig.paths.personalOrders(),
//     siteConfig.paths.personalAddressBooksManagement(),
//     siteConfig.paths.personalOrders(),
// ];

// const authPaths = [
//     siteConfig.paths.login(),
//     siteConfig.paths.register(),
//     siteConfig.paths.orderSearch(),
// ];

export async function middleware(request: NextRequest) {
    // const { pathname } = request.nextUrl;
    // const isAuth = !!request.cookies.get('session_token')?.value;

    // // Chưa đăng nhập thì không cho vào private paths
    // if (!isAuth && privatePaths.some((path) => pathname.startsWith(path))) {
    //     return NextResponse.redirect(new URL(siteConfig.paths.home(), request.url));
    // }

    // // Đăng nhập rồi thì không cho vào auth paths
    // if (isAuth && authPaths.some((path) => pathname.startsWith(path))) {
    //     return NextResponse.redirect(new URL(siteConfig.paths.home(), request.url));
    // }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
