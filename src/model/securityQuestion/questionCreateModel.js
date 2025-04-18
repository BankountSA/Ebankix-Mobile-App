export class QuestionCreateResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new QuestionCreateResponse(json.success, json.data, json.message);
    }
  }