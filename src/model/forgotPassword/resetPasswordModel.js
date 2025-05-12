export class ResetPasswordResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new ResetPasswordResponse(json.success, json.data, json.message);
    }
  }