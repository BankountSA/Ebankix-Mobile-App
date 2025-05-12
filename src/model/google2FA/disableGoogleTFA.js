export class DisableGoogleTFAResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new DisableGoogleTFAResponse(
        json.success,
        json.data || [],
        json.message
      );
    }
  }