export class FileDelete {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new FileDelete(
        json.success,
        json.data,
        json.message
      );
    }
  }
  