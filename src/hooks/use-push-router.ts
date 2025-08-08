/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-restricted-syntax */

'use client';

import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';

export const usePushRouter = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const params = useParams();

    const query = useMemo(() => {
        const res: { [key: string]: string } = {};
        searchParams.forEach((value: string, key: string) => {
            res[key] = value;
        });
        return res;
    }, [searchParams]);

    const pushRouter = (url: string) => {
        router.push(url);
    };
    const replaceRouter = (url: string) => {
        router.replace(url);
    };
    const refreshRouter = () => {
        router.refresh();
    };

    const backRouter = () => {
        router.back();
    };

    const pushChildRouter = (url: string) => {
        router.push(`${pathname}${url}`, {
            scroll: false,
        });
    };

    const createQueryString = useCallback(
        (obj: { [key: string]: any }) => {
            const p = new URLSearchParams(searchParams.toString());
            Object.keys(obj).forEach((key) => {
                if (obj[key]) {
                    p.set(key, obj[key]);
                }
            });

            return p.toString();
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [searchParams],
    );

    const pushQuery = (obj: Record<string, any>, pathName = '') => {
        let res = '';
        if (!pathName) res = pathname;
        else res = pathName;
        const newQuery = {
            ...query,
            ...obj,
        };
        pushRouter(`${res}?${createQueryString(newQuery)}`);
    };

    const handleChangePage = (page: number) => {
        pushQuery({ page: page.toString() });
    };

    const handleChangeLimit = (limit: number) => {
        pushQuery({ limit: limit.toString() });
    };

    const getSearchParam = (searchParam: string) => searchParams.get(searchParam);

    return {
        query,
        pushQuery,
        pushRouter,
        backRouter,
        pushChildRouter,
        createQueryString,
        handleChangeLimit,
        handleChangePage,
        params,
        replaceRouter,
        refreshRouter,
        pathname,
        getSearchParam,
    };
};
