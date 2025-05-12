export class RequestWalletData {
    constructor(id, userId, symbol, balance, status) {
        this.id = id;
        this.userId = userId;
        this.symbol = symbol;
        this.balance = balance;
        this.status = status;
    }

    static fromJson(json) {
        return new RequestWalletData(
            json.id,
            json.user_id,
            json.symbol,
            json.balance,
            json.status
        );
    }
}

export class RequestWalletResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new RequestWalletResponse(
            json.success,
            json.data ? RequestWalletData.fromJson(json.data) : null,
            json.message
        );
    }
}
