export class FileDetailsErrorData {
    constructor(error) {
        this.error = error;
    }

    static fromJson(json) {
        return new FileDetailsErrorData(json.error);
    }
}

export class FileDetailErrorResponse {
    constructor(success, message, data) {
        this.success = success;
        this.message = message;
        this.data = data; 
    }

    static fromJson(json) {
        return new FileDetailErrorResponse(
            json.success,
            json.message,
            json.data ? FileDetailsErrorData.fromJson(json.data) : null
        );
    }
}
