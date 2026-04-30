export class TbuSendOtp {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new TbuSendOtp(
            json.success,
            json.data || [],
            json.message
        );
    }
}
