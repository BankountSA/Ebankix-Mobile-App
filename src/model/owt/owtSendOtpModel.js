export class OwtSendOtp {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new OwtSendOtp(
            json.success,
            json.data || [],
            json.message
        );
    }
}
