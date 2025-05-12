export class BiometricDisableResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data; 
        this.message = message;
    }

    static fromJson(json) {
        return new BiometricDisableResponse(
            json.success,
            json.data || [],
            json.message
        );
    }
}
