export class NewsArticle {
    constructor(id, title, content, imageUpload, status, createdAt) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.imageUpload = imageUpload;
        this.status = status;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new NewsArticle(
            json.id,
            json.title,
            json.content,
            json.image_upload,
            json.status,
            json.created_at
        );
    }
}

export class NewsResponse {
    constructor(status, data, message) {
        this.status = status;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new NewsResponse(
            json.status,
            json.data ? json.data.map(item => NewsArticle.fromJson(item)) : [],
            json.message
        );
    }
}
