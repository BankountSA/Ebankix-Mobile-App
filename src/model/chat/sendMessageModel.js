export class SendMessageDetails {
    constructor(id, ticketId, message, reply, userSent, userRead, adminRead, createdAt, username, imageUrl) {
        this.id = id;
        this.ticketId = ticketId;
        this.message = message;
        this.reply = reply;
        this.userSent = userSent;
        this.userRead = userRead;
        this.adminRead = adminRead;
        this.createdAt = createdAt;
        this.username = username;
        this.imageUrl = imageUrl;
    }

    static fromJson(json) {
        return new SendMessageDetails(
            json.id,
            json.ticket_id,
            json.message,
            json.reply,
            json.user_sent,
            json.user_read,
            json.admin_read,
            json.created_at,
            json.username,
            json.image_url,
        );
    }
}

export class SendMessageResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new SendMessageResponse(
            json.success,
            json.data ? json.data.map(item => SendMessageDetails.fromJson(item)) : [],
            json.message
        );
    }
}
