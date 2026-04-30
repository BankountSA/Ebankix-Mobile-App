export class FileDetailsData {
    constructor(id, userId, proofImage, proofImageSize, createdAt) {

        this.id = id;
        this.userId = userId;
        this.proofImage = proofImage;
        this.proofImageSize = proofImageSize;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new FileDetailsData(
            json.id,
            json.user_id,
            json.proof_image,
            json.proof_image_size,
            json.created_at
        );
    }
}

export class FileDetailResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new FileDetailResponse(
            json.success,
            json.data ? json.data.map(item => FileDetailsData.fromJson(item)) : [],
            json.message
        );
    }
}
