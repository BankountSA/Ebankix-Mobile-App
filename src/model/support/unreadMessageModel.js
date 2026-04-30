export class UnreadMessage {
    constructor({
        id,
        email,
        userId,
        ticketId,
        message,
        reply,
        userSent,
        userRead,
        adminRead,
        createdAt,
        updatedAt,
        subject,
        ticketDate
    }) {
        this.id = id;
        this.email = email;
        this.userId = userId;
        this.ticketId = ticketId;
        this.message = message;
        this.reply = reply;
        this.userSent = userSent;
        this.userRead = userRead;
        this.adminRead = adminRead;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.subject = subject;
        this.ticketDate = ticketDate;
    }

    static fromJson(json) {
        return new UnreadMessage({
            id: json.id,
            email: json.email,
            userId: json.user_id,
            ticketId: json.ticket_id,
            message: json.message,
            reply: json.reply,
            userSent: json.user_sent,
            userRead: json.user_read,
            adminRead: json.admin_read,
            createdAt: json.created_at,
            updatedAt: json.updated_at,
            subject: json.subject,
            ticketDate: json.ticket_date
        });
    }
}

export class UnreadMessageResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data; 
        this.message = message;
    }

    static fromJson(json) {
        return new UnreadMessageResponse(
            json.success,
            json.data ? json.data.map(item => UnreadMessage.fromJson(item)) : [],
            json.message
        );
    }
}
