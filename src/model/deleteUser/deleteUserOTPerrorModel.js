export class DeleteOTPErrorData {
    constructor(error) {
        this.error = error;
    }

    static fromJson(json) {
        return new DeleteOTPErrorData(json.error);
    }
}

export class DeleteOTPErrorResponse {
    constructor(success, message, data) {
        this.success = success;
        this.message = message;
        this.data = data; 
    }

    static fromJson(json) {
        return new DeleteOTPErrorResponse(
            json.success,
            json.message,
            json.data ? DeleteOTPErrorData.fromJson(json.data) : null
        );
    }
}
