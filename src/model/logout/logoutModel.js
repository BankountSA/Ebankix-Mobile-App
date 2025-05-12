export class LogoutResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new LogoutResponse(json.success, json.data, json.message);
    }
  }