export class UserDeleteOTP {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    static fromJson(json) {
        return new UserDeleteOTP(
            json.id,
            json.name,
            json.email
        );
    }
}

export class SentDeleteUserOTP {
    constructor(status, data, message) {
        this.status = status;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new SentDeleteUserOTP(
            json.status,
            json.data ? UserDeleteOTP.fromJson(json.data) : null,
            json.message
        );
    }
}
