export class Question {
    constructor(id, questionText, createdAt, updatedAt) {
        this.id = id;
        this.questionText = questionText;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    static fromJson(json) {
        return new Question(
            json.id,
            json.questions,
            json.created_at,
            json.updated_at
        );
    }
}

export class QuestionResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new QuestionResponse(
            json.success,
            json.data ? json.data.map(item => Question.fromJson(item)) : [],
            json.message
        );
    }
}
