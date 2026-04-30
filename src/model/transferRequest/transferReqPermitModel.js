export class PermissionCheckResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data; 
        this.message = message;
    }

    static fromJson(json) {
        return new PermissionCheckResponse(
            json.success,
            json.data,
            json.message
        );
    }
}
