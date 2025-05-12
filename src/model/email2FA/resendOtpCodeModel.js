export class ResendOtpCodeResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new ResendOtpCodeResponse(json.success, json.data, json.message);
    }
  }