/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-shadow */
/* eslint-disable no-undef */
import { HttpStatus } from '@/constants';

declare namespace Api {
    namespace Fetcher {
        interface SuccessResponse<T> {
            status: HttpStatus.OK;
            message: string;
            data: T[];
            total?: number;
        }

        interface ErrorResponse {
            status: HttpStatus.ERROR | HttpStatus.INVALID | HttpStatus.FORBIDDEN;
            message: string;
            errorCode: string;
            data: null;
        }
    }

    namespace BaseResponse {
        interface TBaseResponse<TData = any> {
            totalResults?: any;
            data: TData;
            message: string;
            isSuccess: boolean;
        }

        interface TResponseErrror {
            message?: string;
            isWarning?: boolean;
            isSuccess?: boolean;
            data?: any;
        }

        type TPostResponse<TData = any> = AxiosResponse<TBaseResponse<TData>>;
    }

    interface RequestConfig {
        url?: string;
        baseURL?: string;
        initialIsLoading?: boolean;
        withCredentials?: boolean;
        method?: MethodType;
        data?: { [key: string]: any };
        headers?: HeadersInit; // Sử dụng HeadersInit thay thế cho { [key: string]: string; }
        noCache?: boolean;
        accessToken?: string;
        signal?: AbortSignal;
        isAuth?: boolean;
    }

    type MethodType = 'GET' | 'POST' | 'PUT' | 'DELETE';

    interface ResponseType {
        data: { [key: string]: any };
        status: number;
        headers: HeadersInit;
    }

    interface FetchResponseType {
        success: boolean;
        data?: Record<string, any>;
        errors?: ICustomError[];
    }

    interface FetchConfig {
        noCache?: boolean;
        signal?: AbortSignal;
    }

    namespace Auth {
        interface VerifyPhoneParams {
            phoneNumber: string;
        }

        export type LoginParams = {
            username: string;
            password: string;
        };

        export type LoginResponse = {
            accessToken: string;
            refreshToken: string;
            refreshTokenExpires: string;
        };

        export type LoginDevParams = {
            userId: number;
            passwordDev: string;
        };

        export type PostOTPConfirm = {
            PhoneNumber?: string;
            OTP?: string;
        };

        export type PostNewPassword = {
            NewPassword?: string;
            ConfirmNewPassword?: string;
            Key?: string;
        };

        interface VerifyPhoneResponse {
            action: string;
            expiredTime: string;
            receiveMethod: string;
        }

        interface LoginByOtpParams {
            phoneNumber: string;
            fullName: string;
            verificationCode: string;
            recaptchaToken: string;
        }

        interface LoginByOtpResponse {
            accessToken: string;
            accountID: number;
            accountUsername: string;
            authUser: number;
            blockedTime: string;
            expiredTime: string;
            fullname: string;
            maximumLoggingInAccount: number;
            phoneNumber: string;
            refreshToken: string;
            ssoToken: string;
            time: string;
            tokenType: string;
            username: string;
        }

        interface SetSessionCookieParams {
            token: string;
            expiredTime: string;
        }

        interface SetSessionCookieResponse {
            token: string;
            expiredTime: string;
        }
    }
    interface CustomError {
        code: string;
        message: string;
        localized_message?: {
            text: string;
            key: string;
            args?: any[];
        };
    }
}
