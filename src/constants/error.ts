/* eslint-disable no-unused-vars */
/* eslint-disable no-shadow */
export enum SystemErrorCodes {
    SYSTEM_ERROR = 'SYSTEM_ERROR',
    WRONG_USER_AGENT = 'WRONG_USER_AGENT',
    CUSTOMER_BLOCKED = 'CUSTOMER_BLOCKED',
    TOKEN_HAS_EXPIRED = 'TOKEN_HAS_EXPIRED',
}

export enum PhoneErrorCodes {
    INVALID_NUMBER = 'INVALID_NUMBER',
}

export enum SessionErrorCodes {
    MISSING_TOKEN = 'MISSING_TOKEN',
}

export enum OrderErrorCodes {
    ERROR_ORDER_DELIVERING = 'ERROR_ORDER_DELIVERING',
}

export const ERRORS = {
    SYSTEM: {
        [SystemErrorCodes.SYSTEM_ERROR]: {
            code: SystemErrorCodes.SYSTEM_ERROR,
            message: 'Lỗi hệ thống!',
        },
        [SystemErrorCodes.TOKEN_HAS_EXPIRED]: {
            code: SystemErrorCodes.TOKEN_HAS_EXPIRED,
            message: 'Phiên đăng nhập hết hạn',
        },
    },
    PHONE: {
        [PhoneErrorCodes.INVALID_NUMBER]: {
            code: PhoneErrorCodes.INVALID_NUMBER,
            message: 'Số điện thoại không hợp lệ',
        },
    },
    CART: {
        UPDATE: 'Cập nhật giỏ hàng thất bại',
        LOAD_CART_FAILED: 'Tải giỏ hàng thất bại',
        ADD: 'Thêm vào giỏ hàng thất bại',
        PRODUCT_NOT_FOUND: 'Sản phẩm không tồn tại',
        PRODUCT_NOT_FOR_SALE: 'Sản phẩm không tồn tại',
        UNIT_NOT_FOR_SALE: 'Sản phẩm không tồn tại',
        QUANTITY_IS_GREATER_THAN_999: 'Vượt quá số lượng cho phép trong giỏ hàng',
        DELIVER_NOT_IN_SAME_DAY:
            'Hiện tại đã ngoài giờ làm việc, chúng tôi sẽ giao đến cho bạn ngay khi bắt đầu ca làm việc tiếp theo',
        OUT_OF_DELIVERY_RANGE: 'Khu vực này hiện chưa hỗ trợ giao hàng',
        SESSION_INVALID: 'Vui lòng tải lại trang web',
    },
    SESSION: {
        [SessionErrorCodes.MISSING_TOKEN]: {
            code: SessionErrorCodes.MISSING_TOKEN,
            message: 'Không tìm thấy token',
        },
    },
    CHECKOUT: {
        NOTE_MAX_LENGTH: 'Vui lòng nhập tối đa không quá 200 ký tự',
        NO_ADDRESS: 'NO_ADDRESS',
        CART_DATA_MISMATCHED: 'CART_DATA_MISMATCHED',
    },
    FIELD: {
        INVALID: 'Thông tin không hợp lệ!',
        REQUIRED(val?: string | undefined) {
            return val ? `Trường ${val} là bắt buộc` : 'Vui lòng nhập thông tin';
        },
        MIN_LENGTH_X_CHARACTERS(val: number) {
            return `Vui lòng nhập ít nhất ${val} ký tự`;
        },
        MAX_LENGTH_X_CHARACTERS(val: number) {
            return `Vui lòng không nhập quá ${val} ký tự`;
        },
    },
    ADDRESS: {
        NOT_GRANT_LOCATION_PERMISSION:
            'Vui lòng bật định vị trình duyệt hoặc nhập thông tin của bạn',
        NOT_GET_LOCATION: 'Không thể xác định vị trí của bạn',
        UNSUITABLE_LOCATION: 'Địa chỉ không hợp lệ',
        CREATE_ADDRESS_FAILED: 'Tạo địa chỉ lỗi',
        WRONG_COORDINATE: 'Vị trí không hợp lệ',
        CAN_NOT_DELETE_DEFAULT_ADDRESS: 'Không thể xóa địa chỉ mặc định',
    },
    ACCOUNT: {
        UPDATE_PROFILE: 'Cập nhật thông tin cá nhân thất bại',
    },
    ORDER: {
        [OrderErrorCodes.ERROR_ORDER_DELIVERING]: 'Đơn hàng đang giao hàng, bạn không thể hủy đơn',
    },
};

export const ERRORCODE = {
    ADDRESS: {
        NO_ADDRESS: 'NO_ADDRESS',
        CAN_NOT_DEACTIVATE_DEFAULT_ADDRESS: 'CONSUMER_ERR_UPDATE_SELF_ADD_BOOK',
    },
    CART: {
        PRODUCT_NOT_FOR_SALE: 'PRODUCT_NOT_FOR_SALE',
        UNIT_NOT_FOR_SALE: 'UNIT_NOT_FOR_SALE',
        PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
        UNSUITABLE_LOCATION: 'UNSUITABLE_LOCATION',
        QUANTITY_IS_GREATER_THAN_999: 'QUANTITY_IS_GREATER_THAN_999',
        DELIVER_NOT_IN_SAME_DAY: 'DELIVER_NOT_IN_SAME_DAY',
        OUT_OF_DELIVERY_RANGE: 'OUT_OF_DELIVERY_RANGE',
        SESSION_INVALID: 'SESSION_INVALID',
        CART_DATA_MISMATCHED: 'CART_DATA_MISMATCHED',
    },
    FIELD: {
        VALIDATION_ERROR: 'ValidationError',
    },
};
