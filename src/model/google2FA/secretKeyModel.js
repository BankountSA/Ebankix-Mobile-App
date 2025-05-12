export class GoogleSecretKeyData {
    constructor(url, secret) {
      this.url = url;
      this.secret = secret;
    }
  
    static fromJson(json) {
      return new GoogleSecretKeyData(json.url, json.Secret);
    }
  }
  
  export class GoogleSecretKeyResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new GoogleSecretKeyResponse(
        json.success,
        json.data ? GoogleSecretKeyData.fromJson(json.data) : null,
        json.message
      );
    }
  }
  