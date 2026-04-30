export class TBUErrorResponse {
    constructor(status, message, data) {
        this.status = status;
        this.message = message;
        this.data = data;
    }

    static fromJson(json) {
        return new TBUErrorResponse(
            json.status,
            json.message,
            json.data ? TBUErrorData.fromJson(json.data) : new TBUErrorData(null, null, null, null, null)
        );
    }
}

export class TBUErrorData {
    constructor(from_account, to_account, username, amount, error) {
        this.from_account = from_account;
        this.to_account = to_account;
        this.username = username;
        this.amount = amount;
        this.error = error;
    }

    static fromJson(json) {
        return new TBUErrorData(
            json?.from_account ?? null,
            json?.to_account ?? null,
            json?.username ?? null,
            json?.amount ?? null,
            json?.error ?? null  
        );
    }
}