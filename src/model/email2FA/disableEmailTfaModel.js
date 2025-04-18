export class DisableEmailTFAResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new DisableEmailTFAResponse(
        json.success,
        json.data || [],
        json.message
      );
    }
  }