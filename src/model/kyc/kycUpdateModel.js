export class KycUpdateData {
    constructor(
        id,
        userId,
        firstName,
        lastName,
        dateOfBirth,
        country,
        address,
        documentType,
        documentNumber,
        documentExpiryDate,
        idFrontDocument,
        idBackDocument,
        addressProof,
        step1,
        step2,
        step3,
        step4,
        step5,
        status
    ) {
        this.id = id;
        this.userId = userId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.dateOfBirth = dateOfBirth;
        this.country = country;
        this.address = address;
        this.documentType = documentType;
        this.documentNumber = documentNumber;
        this.documentExpiryDate = documentExpiryDate;
        this.idFrontDocument = idFrontDocument;
        this.idBackDocument = idBackDocument;
        this.addressProof = addressProof;
        this.step1 = step1;
        this.step2 = step2;
        this.step3 = step3;
        this.step4 = step4;
        this.step5 = step5;
        this.status = status;
    }

    static fromJson(json) {
        return new KycUpdateData(
            json.id,
            json.user_id, 
            json.firstname, 
            json.lastname,
            json.date_of_birth,
            json.country,
            json.address,
            json.document_type,
            json.document_number,
            json.document_expiry_date,
            json.id_front_document,
            json.id_back_document,
            json.address_proof,
            json.step1,
            json.step2,
            json.step3,
            json.step4,
            json.step5,
            json.status
        );
    }
}

export class KycUpdateResponse {
    constructor(status, user, message) {
        this.status = status;
        this.user = user;
        this.message = message;
    }

    static fromJson(json) {
        return new KycUpdateResponse(
            json.status,
            (Array.isArray(json.data) && json.data.length === 0) || json.data === null
                ? null  
                : KycUpdateData.fromJson(json.data), 
            json.message
        );
    }
}
