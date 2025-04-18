export class UserDetails {
  constructor(id, name, email, firstName, lastName, profileImage, phoneNo, country, tfa, tfaGoogleSecret, tfaGoogleVerified, kycVerified) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.firstName = firstName;
    this.lastName = lastName;
    this.profileImage = profileImage;
    this.phoneNo = phoneNo;
    this.country = country;
    this.tfa = tfa;
    this.tfaGoogleSecret = tfaGoogleSecret;
    this.tfaGoogleVerified = tfaGoogleVerified;
    this.kycVerified = kycVerified;
  }

  static fromJson(json) {
    return new UserDetails(
      json.id,
      json.name,
      json.email,
      json.first_name,
      json.last_name,
      json.profile_image,
      json.phone_no,
      json.country,
      json.tfa,
      json.tfa_google_secret,
      json.tfa_google_verified,
      json.kyc_verified
    );
  }
}

export class LoginTfaVerifyResponse {
  constructor(success, token, user, message) {
    this.success = success;
    this.token = token;
    this.user = user;
    this.message = message;
  }

  static fromJson(json) {
    return new LoginTfaVerifyResponse(
      json.success,
      json.data?.token,
      json.data?.me ? UserDetails.fromJson(json.data.me) : null,
      json.message
    );
  }
}
