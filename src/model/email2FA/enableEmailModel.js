export class EnableEmailResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new EnableEmailResponse(json.success, json.data, json.message);
    }
  }