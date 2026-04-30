export class ProfileValidationData {
    constructor({
        firstname,
        lastname,
        dateOfBirth,
        phoneNo,
        idType,
        idNumber,
        countryResidence,
        countryCitizenship,
        ownerFullname,
        ownerDob,
        ownerIdType,
        ownerIdNumber,
        ownerRelationship,
        ownerPhoneNo,
        ownerAddress,
        address1,
        city,
        state,
        zipcode,
        country,
        mailingName,
        mailingPhoneNo,
        mailingAddress1,
        mailingCity,
        mailingZipcode,
        mailingCountry,
        mailingState
    }) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.dateOfBirth = dateOfBirth;
        this.phoneNo = phoneNo;
        this.idType = idType;
        this.idNumber = idNumber;
        this.countryResidence = countryResidence;
        this.countryCitizenship = countryCitizenship;
        this.ownerFullname = ownerFullname;
        this.ownerDob = ownerDob;
        this.ownerIdType = ownerIdType;
        this.ownerIdNumber = ownerIdNumber;
        this.ownerRelationship = ownerRelationship;
        this.ownerPhoneNo = ownerPhoneNo;
        this.ownerAddress = ownerAddress;
        this.address1 = address1;
        this.city = city;
        this.state = state;
        this.zipcode = zipcode;
        this.country = country;
        this.mailingName = mailingName;
        this.mailingPhoneNo = mailingPhoneNo;
        this.mailingAddress1 = mailingAddress1;
        this.mailingCity = mailingCity;
        this.mailingZipcode = mailingZipcode;
        this.mailingCountry = mailingCountry;
        this.mailingState = mailingState;
    }

    static fromJson(json) {
        return new ProfileValidationData({
            firstname: json.firstname,
            lastname: json.lastname,
            dateOfBirth: json.date_of_birth,
            phoneNo: json.phone_no,
            idType: json.id_type,
            idNumber: json.id_number,
            countryResidence: json.country_residence,
            countryCitizenship: json.country_citizenship,
            ownerFullname: json.owner_fullname,
            ownerDob: json.owner_dob,
            ownerIdType: json.owner_id_type,
            ownerIdNumber: json.owner_id_number,
            ownerRelationship: json.owner_relationship,
            ownerPhoneNo: json.owner_phone_no,
            ownerAddress: json.owner_address,
            address1: json.address1,
            city: json.city,
            state: json.state,
            zipcode: json.zipcode,
            country: json.country,
            mailingName: json.mailing_name,
            mailingPhoneNo: json.mailing_phone_no,
            mailingAddress1: json.mailing_address1,
            mailingCity: json.mailing_city,
            mailingZipcode: json.mailing_zipcode,
            mailingCountry: json.mailing_country,
            mailingState: json.mailing_state
        });
    }
}

export class ProfileValidationErrorResponse {
    constructor(status, message, data) {
        this.status = status;
        this.message = message;
        this.data = data; // instance of ValidationData
    }

    static fromJson(json) {
        return new ProfileValidationErrorResponse(
            json.status,
            json.message,
            json.data ? ProfileValidationData.fromJson(json.data) : null
        );
    }
}
