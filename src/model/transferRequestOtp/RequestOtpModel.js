export class OtpSettings {
    constructor(
      id,
      actionRequiredAccount,
      otpRequiredAccount,
      actionRequiredUser,
      otpRequiredUser,
      actionRequiredWire,
      otpRequiredWire,
      actionRequiredCard,
      otpRequiredCard,
      updatedAt,
      createdAt
    ) {
      this.id = id;
      this.actionRequiredAccount = actionRequiredAccount;
      this.otpRequiredAccount = otpRequiredAccount;
      this.actionRequiredUser = actionRequiredUser;
      this.otpRequiredUser = otpRequiredUser;
      this.actionRequiredWire = actionRequiredWire;
      this.otpRequiredWire = otpRequiredWire;
      this.actionRequiredCard = actionRequiredCard;
      this.otpRequiredCard = otpRequiredCard;
      this.updatedAt = updatedAt;
      this.createdAt = createdAt;
    }
  
    static fromJson(json) {
      return new OtpSettings(
        json.id,
        json.action_required_account,
        json.otp_required_account,
        json.action_required_user,
        json.otp_required_user,
        json.action_required_wire,
        json.otp_required_wire,
        json.action_required_card,
        json.otp_required_card,
        json.updated_at,
        json.created_at
      );
    }
  }
  
  export class OtpSettingsResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new OtpSettingsResponse(
        json.success,
        json.data ? OtpSettings.fromJson(json.data) : null,
        json.message
      );
    }
  }
  