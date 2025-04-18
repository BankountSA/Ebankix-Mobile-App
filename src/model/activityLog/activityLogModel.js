export class LogDetails {
    constructor(id, userId, activity, description, ip, location, browser,
        type, status, createdAt, updatedAt
    ) {
        this.id = id;
        this.userId = userId;
        this.activity = activity;
        this.description = description;
        this.ip = ip;
        this.location = location;
        this.browser = browser;
        this.type = type;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    static fromJson(json) {
        return new LogDetails(
            json.id,
            json.user_id,
            json.activity,
            json.description,
            json.ip,
            json.location,
            json.browser,
            json.type,
            json.status,
            json.created_at,
            json.updated_at,
        );
    }
}

export class ActivityList {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new ActivityList(
            json.success,
            json.data ? json.data.map(item => LogDetails.fromJson(item)) : [],
            json.message
        );
    }
}
