export class RegisterResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data; 
      this.message = message;
    }
  
    static fromJson(json) {
      return new RegisterResponse(
        json.success,
        json.data?.name, 
        json.message
      );
    }
  }