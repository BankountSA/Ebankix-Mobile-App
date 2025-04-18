export class FileUploadData {
    constructor(userId, proofImage, proofImageSize, createdAt) {
        this.userId = userId;
        this.proofImage = proofImage;
        this.proofImageSize = proofImageSize;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new FileUploadData(
            json.user_id,
            json.proof_image,
            json.proof_image_size,
            json.created_at
        );
    }
}

  export class FileUploadResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new FileUploadResponse(
        json.success,
        json.data ? FileUploadData.fromJson(json.data) : null,
        json.message
      );
    }
  }
  