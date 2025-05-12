export class ListDetails {
    constructor(id, ticketId, subject, message,reply, status, createdAt) {
        this.id = id;
        this.ticketId = ticketId;
        this.subject = subject;
        this.message = message;
        this.reply = reply;
        this.status = status;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new ListDetails(
            json.id,
            json.ticket_id,
            json.subject,
            json.message,
            json.reply,
            json.status,
            json.created_at,
        );
    }
}

export class TicketList {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new TicketList(
            json.success,
            json.data ? json.data.map(item => ListDetails.fromJson(item)) : [],
            json.message
        );
    }
}
