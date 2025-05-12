export class CardDetails {
    constructor(id, userId, userName, currency, cardNumber, expireMonth, expireYear) {
        this.id = id;
        this.userId = userId;
        this.userName = userName;
        this.currency = currency;
        this.cardNumber = cardNumber;
        this.expireMonth = expireMonth;
        this.expireYear = expireYear;
    }

    static fromJson(json) {
        return new CardDetails(
            json.id,
            json.user_id,
            json.user_name,
            json.currency,
            json.card_number,
            json.expire_month,
            json.expire_year
        );
    }
}

export class CardListResponse {
    constructor(success, cards, message) {
        this.success = success;
        this.cards = cards;
        this.message = message;
    }

    static fromJson(json) {
        return new CardListResponse(
            json.success,
            json.data ? json.data.map(CardDetails.fromJson) : [],
            json.message
        );
    }
}
