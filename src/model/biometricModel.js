export class BiometricResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data; 
        this.message = message;
    }

    static fromJson(json) {
        return new BiometricResponse(
            json.success,
            json.data || [],
            json.message
        );
    }
}
