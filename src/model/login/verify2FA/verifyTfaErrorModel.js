export class LoginVerifyTfaErrorResponse {
    constructor(success, message, data) {
        this.success = success;
        this.message = message;
        this.data = data;
    }

    static fromJson(json) {
        return new LoginVerifyTfaErrorResponse(
            json.success,
            json.message,
            json.data ? ErrorData.fromJson(json.data) : null
        );
    }
}

export class ErrorData {
    constructor(error) {
        this.error = error;
    }

    static fromJson(json) {
        return new ErrorData(json.error);
    }
}
