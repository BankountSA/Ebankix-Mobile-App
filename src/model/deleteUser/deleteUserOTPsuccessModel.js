export class DeleteUserOTPVerifyResponse {
    constructor(status, data, message) {
        this.status = status;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new DeleteUserOTPVerifyResponse(
            json.status,
            json.data || [],
            json.message
        );
    }
}
