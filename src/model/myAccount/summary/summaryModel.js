export class Summary {
    constructor(
        id,profileType, name, firstName, lastName, companyName,
        email, dateOfBirth,profileImage,phoneNo,country,countryName,state,
        city, address1,address2,zipcode,idType,idNumber,countryResidence,countryCitizenship,homePhone,officePhone,
        fax,ownerFullname,ownerDob,ownerIdType,ownerIdNumber,ownerRelationship,ownerPhoneNo,ownerAddress,
        mailingName,mailingPhoneNo, mailingAddress1,mailingAddress2,mailingCity, mailingZipcode,mailingCountry,
        mailingState,emailVerifiedAt,kycVerified,tfa,tfaGoogleVerified,blocked,isassignCompanyProfile,deviceId,deviceToken,
        deviceType,createdAt,updatedAt       
        ) {
      this.id = id;
      this.profileType = profileType;
      this.name = name;
      this.firstName = firstName;
      this.lastName = lastName;
      this.companyName = companyName;
      this.email = email;
      this.dateOfBirth = dateOfBirth;
      this.profileImage = profileImage;
      this.phoneNo = phoneNo;
      this.country = country;
      this.countryName = countryName;
      this.state = state;
      this.city = city;
      this.address1 = address1;
      this.address2 = address2;
      this.zipcode = zipcode;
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
      this.mailingName = mailingName;
      this.mailingPhoneNo = mailingPhoneNo;
      this.mailingAddress1 = mailingAddress1;
      this.mailingAddress2 = mailingAddress2;
      this.mailingCity = mailingCity;
      this.mailingZipcode = mailingZipcode;
      this.mailingCountry = mailingCountry;
      this.mailingState = mailingState;
      this.emailVerifiedAt = emailVerifiedAt;
      this.kycVerified = kycVerified;
      this.tfa = tfa;
      this.tfaGoogleVerified = tfaGoogleVerified;
      this.blocked = blocked;
      this.isassignCompanyProfile = isassignCompanyProfile;
      this.deviceId = deviceId;
      this.deviceToken = deviceToken;
      this.deviceType = deviceType;
      this.createdAt = createdAt;
      this.updatedAt = updatedAt;      
    }


  
    static fromJson(json) {
      return new Summary(
        json.id,
        json.profile_type,
        json.name,
        json.firstname,
        json.lastname,
        json.companyname,
        json.email,
        json.date_of_birth,
        json.profile_image,
        json.phone_no,
        json.country,
        json.country_name,
        json.state,
        json.city,
        json.address1,
        json.address2,
        json.zipcode,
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
        json.mailing_name,
        json.mailing_phone_no,
        json.mailing_address1,
        json.mailing_address2,
        json.mailing_city,
        json.mailing_zipcode,
        json.mailing_country,
        json.mailing_state,
        json.email_verified_at,
        json.kyc_verified,
        json.tfa,
        json.tfa_google_verified,
        json.blocked,
        json.isassign_company_profile,
        json.device_id,
        json.device_token,
        json.device_type,
        json.created_at,
        json.updated_at,

      );
    }
  }
  
  export class UserDetailSummary {
    constructor(success, summary, message) {
      this.success = success;
      this.summary = summary;
      this.message = message;
    }
  
    static fromJson(json) {
      return new UserDetailSummary(
        json.success,
        json.data ? Summary.fromJson(json.data) : null,
        json.message
      );
    }
  }
  