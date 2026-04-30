export class RegisterErrorResponse {
    constructor(status, data, message) {
      this.status = status;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new RegisterErrorResponse(
        json.status ?? json.success,
        json.data,
        json.message
      );
    }
  
    getFirstErrorMessage() {
      if (!this.data) return null;
  
      const values = Object.values(this.data);
  
      // If error values are arrays (e.g., ["The name field is required."])
      if (Array.isArray(values[0])) {
        return values[0][0]; // first error message from first key
      }
  
      // If it's a single error string (e.g., "This Username is already taken.")
      if (typeof values[0] === 'string') {
        return values[0];
      }
  
      return null;
    }
  }
  