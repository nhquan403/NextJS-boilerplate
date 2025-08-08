import { HttpMethod } from '@/constants';
import { fetcher } from '@/helpers/fetcher';
import { Api } from '@/types/api';

const urlPath = 'authentication';

export const API_URLS = {
    LOGIN: `${urlPath}/login`,
    LOGIN_DEV: `${urlPath}/login-dev`,
    GET_LIST_ACCOUNT: `${urlPath}/login-dev/users`,
    REFRESH_TOKEN: `${urlPath}/refresh-token`,
    SEND_OTP_FORGOT_PASSWORD: `${urlPath}/SMSSentOTPForgotPassword`,
    CONFIRM_OTP: `${urlPath}/ConfirmOTPForgotPassword`,
    RESET_PASSWORD: `${urlPath}/ResetPassword`,
};

export function AuthService() {
    return {
        login(data: Api.Auth.LoginParams) {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.POST,
                url: API_URLS.LOGIN,
                data,
            });
        },
        loginDev(data: Api.Auth.LoginDevParams) {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.POST,
                url: API_URLS.LOGIN_DEV,
                data,
            });
        },
        getListAccount() {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.GET,
                url: API_URLS.GET_LIST_ACCOUNT,
            });
        },
        refreshToken(data: { refreshToken: string }) {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.POST,
                url: API_URLS.REFRESH_TOKEN,
                data,
            });
        },

        sendOTPForgotPassword(PhoneNumber?: string) {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.POST,
                url: API_URLS.SEND_OTP_FORGOT_PASSWORD,
                data: { PhoneNumber },
            });
        },
        confirmOTP(data: Api.Auth.PostOTPConfirm) {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.POST,
                url: API_URLS.CONFIRM_OTP,
                data,
            });
        },
        resetPassword(data: Api.Auth.PostNewPassword) {
            return fetcher<Api.BaseResponse.TPostResponse<Api.Auth.LoginResponse>>({
                method: HttpMethod.POST,
                url: API_URLS.RESET_PASSWORD,
                data,
            });
        },
    };
}
