export class AddTicketResponseData {
    constructor(id, ticket_id, subject, message, reply, status, created_at) {
      this.id = id;
      this.ticket_id = ticket_id;
      this.subject = subject;
      this.message = message;
      this.reply = reply;
      this.status = status;
      this.created_at = created_at;
    }
  
    static fromJson(json) {
      return new AddTicketResponseData(json.id, json.ticket_id, json.subject, json.message, json.reply, json.status, json.created_at);
    }
  }
  
  export class AddTicketResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new AddTicketResponse(
        json.success,
        json.data ? AddTicketResponseData.fromJson(json.data) : null,
        json.message
      );
    }
  }
  