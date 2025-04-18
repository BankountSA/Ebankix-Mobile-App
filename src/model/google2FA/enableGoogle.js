export class UserDetailsTFA {
    constructor(id, name, email,  profileImage, tfa, tfaGoogleSecret, tfaGoogleVerified, kycVerified) {
      this.id = id;
      this.name = name;
      this.email = email;
      this.profileImage = profileImage;
      this.tfa = tfa;
      this.tfaGoogleSecret = tfaGoogleSecret;
      this.tfaGoogleVerified = tfaGoogleVerified;
      this.kycVerified = kycVerified;
    }
  
    static fromJson(json) {
      return new UserDetailsTFA(
        json.id,
        json.name,
        json.email,
        json.profile_image,
        json.tfa,
        json.tfa_google_secret,
        json.tfa_google_verified,
        json.kyc_verified
      );
    }
  }
  
  export class GoogleTfaVerifyResponse {
    constructor(success, user, message) {
      this.success = success;
      this.user = user;
      this.message = message;
    }
  
    static fromJson(json) {
      return new GoogleTfaVerifyResponse(
        json.success,
        json.data ? UserDetailsTFA.fromJson(json.data) : null,
        json.message
      );
    }
  }
  