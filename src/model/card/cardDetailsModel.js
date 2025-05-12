export class UserDetails {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }

    static fromJson(json) {
        return new UserDetails(json.id, json.name);
    }
}

export class CardType {
    constructor(id, type, format) {
        this.id = id;
        this.type = type;
        this.format = format;
    }

    static fromJson(json) {
        return new CardType(json.id, json.type, json.format);
    }
}

export class CardDetailsResponse {
    constructor(success, user, cardTypes, message) {
        this.success = success;
        this.user = user;
        this.cardTypes = cardTypes;
        this.message = message;
    }

    static fromJson(json) {
        return new CardDetailsResponse(
            json.success,
            json.data.user ? UserDetails.fromJson(json.data.user) : null,
            json.data.card_types ? json.data.card_types.map(CardType.fromJson) : [],
            json.message
        );
    }
}
