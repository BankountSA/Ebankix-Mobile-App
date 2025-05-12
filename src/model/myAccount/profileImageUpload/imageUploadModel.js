export class ProfileImageUploadData {
    constructor(
        firstName, lastName, companyName, profileImage, proofImage, dateOfBirth, phoneNo,
        idType, idNumber, countryResidence, countryCitizenship, homePhone, officePhone,
        fax, ownerFullname, ownerDob, ownerIdType, ownerIdNumber, ownerRelationship,
        ownerPhoneNo, ownerAddress, country, state,
        city, address1, address2, zipcode,
        mailingName, mailingPhoneNo, mailingAddress1, mailingAddress2, mailingCity, mailingZipcode, mailingCountry,
        mailingState
    ) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.companyName = companyName;
        this.profileImage = profileImage;
        this.proofImage = proofImage;
        this.dateOfBirth = dateOfBirth;
        this.phoneNo = phoneNo;
        this.idType = idType;
        this.idNumber = idNumber;
        this.countryResidence = countryResidence;
        this.countryCitizenship = countryCitizenship;
        this.homePhone = homePhone;
        this.officePhone = officePhone;
        this.fax = fax;
        this.ownerFullname = ownerFullname;
        this.ownerDob = ownerDob;
        this.ownerIdType = ownerIdType;
        this.ownerIdNumber = ownerIdNumber;
        this.ownerRelationship = ownerRelationship;
        this.ownerPhoneNo = ownerPhoneNo;
        this.ownerAddress = ownerAddress;
        this.country = country;
        this.state = state;
        this.city = city;
        this.address1 = address1;
        this.address2 = address2;
        this.zipcode = zipcode;
        this.mailingName = mailingName;
        this.mailingPhoneNo = mailingPhoneNo;
        this.mailingAddress1 = mailingAddress1;
        this.mailingAddress2 = mailingAddress2;
        this.mailingCity = mailingCity;
        this.mailingZipcode = mailingZipcode;
        this.mailingCountry = mailingCountry;
        this.mailingState = mailingState;
    }



    static fromJson(json) {
        return new ProfileImageUploadData(
            json.firstname,
            json.lastname,
            json.companyname,
            json.profile_image,
            json.proof_image,
            json.date_of_birth,
            json.phone_no,
            json.id_type,
            json.id_number,
            json.country_residence,
            json.country_citizenship,
            json.home_phone,
            json.office_phone,
            json.fax,
            json.owner_fullname,
            json.owner_dob,
            json.owner_id_type,
            json.owner_id_number,
            json.owner_relationship,
            json.owner_phone_no,
            json.owner_address,
            json.country,
            json.state,
            json.city,
            json.address1,
            json.address2,
            json.zipcode,
            json.mailing_name,
            json.mailing_phone_no,
            json.mailing_address1,
            json.mailing_address2,
            json.mailing_city,
            json.mailing_zipcode,
            json.mailing_country,
            json.mailing_state,
        );
    }
}

export class ProfileImageUploadResponse {
    constructor(success, upload, message) {
        this.success = success;
        this.upload = upload;
        this.message = message;
    }

    static fromJson(json) {
        return new ProfileImageUploadResponse(
            json.success,
            json.data ? ProfileImageUploadData.fromJson(json.data) : null,
            json.message
        );
    }
}
