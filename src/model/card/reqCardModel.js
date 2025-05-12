export class CardRequest {
    constructor(userId, cardType, status) {
        this.userId = userId;
        this.cardType = cardType;
        this.status = status;
    }

    static fromJson(json) {
        return new CardRequest(
            json.user_id,
            json.cardtype,
            json.status
        );
    }
}

export class CardRequestResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new CardRequestResponse(
            json.success,
            json.data ? CardRequest.fromJson(json.data) : null,
            json.message
        );
    }
}
