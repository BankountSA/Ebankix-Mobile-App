export class AccountListErrorData {
    constructor(error) {
        this.error = error;
    }

    static fromJson(json) {
        return new AccountListErrorData(json.error);
    }
}

export class AccountListErrorResponse {
    constructor(success, message, data) {
        this.success = success;
        this.message = message;
        this.data = data; 
    }

    static fromJson(json) {
        return new AccountListErrorResponse(
            json.success,
            json.message,
            json.data ? AccountListErrorData.fromJson(json.data) : null
        );
    }
}
