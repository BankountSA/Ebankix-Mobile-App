export class ChangePswdResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new ChangePswdResponse(
        json.success,
        json.data || [],
        json.message
      );
    }
  }