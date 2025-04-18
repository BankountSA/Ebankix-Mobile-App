export class TicketDetails {
    constructor(id, ticketId, subject, message, reply, status, createdAt) {
        this.id = id;
        this.ticketId = ticketId;
        this.subject = subject;
        this.message = message;
        this.reply = reply;
        this.status = status;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new TicketDetails(
            json.id,
            json.ticket_id,
            json.subject,
            json.message,
            json.reply,
            json.status,
            json.created_at
        );
    }
}

export class ChatDetails {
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
        return new ChatDetails(
            json.id,
            json.ticket_id,
            json.message,
            json.reply,
            json.user_sent,
            json.user_read,
            json.admin_read,
            json.created_at,
            json.username,
            json.image_url
        );
    }
}

export class TicketChatResponse {
    constructor(success, ticket, chats, message) {
        this.success = success;
        this.ticket = ticket;
        this.chats = chats;
        this.message = message;
    }

    static fromJson(json) {
        return new TicketChatResponse(
            json.success,
            json.data ? TicketDetails.fromJson(json.data.ticket) : null,
            json.data && json.data.chats ? json.data.chats.map(chat => ChatDetails.fromJson(chat)) : [],
            json.message
        );
    }
}
