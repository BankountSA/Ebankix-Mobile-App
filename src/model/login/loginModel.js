export class User {
  constructor(id, name, email, firstName, lastName, profileImage, phoneNo, country, tfa, kycVerified, faceEnabled, fingerprintEnabled ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.firstName = firstName;
    this.lastName = lastName;
    this.profileImage = profileImage;
    this.phoneNo = phoneNo;
    this.country = country;
    this.tfa = tfa;
    this.tfa = tfa;
    this.kycVerified = kycVerified;
    this.faceEnabled = faceEnabled;
    this.fingerprintEnabled = fingerprintEnabled;

  }

  static fromJson(json) {
    return new User(
      json.id,
      json.name,
      json.email,
      json.first_name,
      json.last_name,
      json.profile_image,
      json.phone_no,
      json.country,
      json.tfa, 
      json.kyc_verified,
      json.face_enabled,
      json.fingerprint_enabled,
    );
  }
}

export class LoginResponse {
  constructor(success, token, user, message) {
    this.success = success;
    this.token = token;
    this.user = user;
    this.message = message;
  }

  static fromJson(json) {
    return new LoginResponse(
      json.success,
      json.data?.token,
      User.fromJson(json.data?.me),
      json.message
    );
  }
}
