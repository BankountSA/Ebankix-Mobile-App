export class IWTErrorResponse {
    constructor(success, message, data) {
      this.success = success;
      this.message = message;
      this.data = data;
    }
  
    static fromJson(json) {
      return new IWTErrorResponse(
        json.success,
        json.message,
        json.data ? IWTErrorData.fromJson(json.data) : null
      );
    }
  }
  
  export class IWTErrorData {
    constructor(error) {
      this.error = error;
    }
  
    static fromJson(json) {
      return new IWTErrorData(json.error);
    }
  }
  