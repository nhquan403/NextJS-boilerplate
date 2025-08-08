/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
/* eslint-disable no-nested-ternary */
/* eslint-disable react-hooks/rules-of-hooks */
// import { checkFetcherError } from './auth';
import { ERRORS, HttpStatus, SystemErrorCodes } from '@/constants';
import { Api } from '@/types/api';

class AuthTokens {
    private sessionToken = '';

    get sessionTokenValue() {
        return this.sessionToken;
    }

    set sessionTokenValue(token: string) {
        if (typeof window === 'undefined') {
            throw new Error('Cannot set session token on server side');
        }
        this.sessionToken = token;
    }
}

export const clientAuthTokens = new AuthTokens();

export const fetcher = async <T>(
    config: Api.RequestConfig,
): Promise<[Api.Fetcher.SuccessResponse<T> | null, Api.Fetcher.ErrorResponse | null]> => {
    const { url, baseURL, method = 'GET', data, headers, noCache, signal, isAuth = true } = config;
    const authorization = `Bearer ${clientAuthTokens.sessionTokenValue}`;

    const body = data ? (data instanceof FormData ? data : JSON.stringify(data)) : undefined;

    const fetchHeaders: HeadersInit = {
        Accept: '*/*',
        ...(url && isAuth && { Authorization: authorization }),
        ...(!(data instanceof FormData) && { 'Content-Type': 'application/json' }),
    };

    const currentURL = baseURL;

    try {
        const response = await fetch(`${currentURL}${url}`, {
            method,
            headers: {
                ...fetchHeaders,
                ...headers,
            },
            body,
            signal,
            ...(!!noCache && { cache: 'no-store' }),
        });

        const responseData = await response.json();

        if (responseData.status === HttpStatus.OK) {
            return [responseData as Api.Fetcher.SuccessResponse<T>, null];
        }

        // await checkFetcherError({ responseData });

        return [null, responseData as Api.Fetcher.ErrorResponse];
    } catch (error: any) {
        console.log('fetcher error', { error, config });

        // Handle network or other ERRORS
        return [
            null,
            {
                status: HttpStatus.ERROR,
                message: ERRORS.SYSTEM[SystemErrorCodes.SYSTEM_ERROR].message,
                errorCode: SystemErrorCodes.SYSTEM_ERROR,
                data: null,
            },
        ];
    }
};
