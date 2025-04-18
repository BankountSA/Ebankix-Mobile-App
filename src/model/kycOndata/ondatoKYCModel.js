export class OndatoKycVerificationData {
    constructor(id, uid, idvId, externalId, status, idvExpired, redirectUrl) {
        this.id = id;
        this.uid = uid;
        this.idvId = idvId;
        this.externalId = externalId;
        this.status = status;
        this.idvExpired = idvExpired;
        this.redirectUrl = redirectUrl;
    }

    static fromJson(json) {
        return new OndatoKycVerificationData(
            json.id,
            json.uid,
            json.idv_id,
            json.external_id,
            json.status,
            json.idv_expired,
            json.redirect_url
        );
    }
}

export class OndatoKycVerificationResponse {
    constructor(status, data, message) {
        this.status = status;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new OndatoKycVerificationResponse(
            json.status,
            json.data ? OndatoKycVerificationData.fromJson(json.data) : null,
            json.message
        );
    }
}
