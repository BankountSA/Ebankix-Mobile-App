export class GetCountries {
    constructor(id, code, name, phoneCode) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.phoneCode = phoneCode;
    }

    static fromJson(json) {
        return new GetCountries(
            json.id,
            json.code,
            json.name,
            json.phoneCode
        );
    }
}

export class CountryListResponse {
    constructor(status, data, message) {
        this.status = status;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new CountryListResponse(
            json.status,
            json.data ? json.data.map(item => GetCountries.fromJson(item)) : [],
            json.message
        );
    }
}
