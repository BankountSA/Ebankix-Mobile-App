export class AppSettings {
    constructor(
      id,
      company1,
      company2,
      timezone,
      dateFormat,
      timeFormat,
      sitename,
      hideBlockedAcc,
      isUserRemove,
      isSwiftCode,
      isSortCode,
      userTransferType,
      adminTransferType,
      updatedAt,
      createdAt
    ) {
      this.id = id;
      this.company1 = company1;
      this.company2 = company2;
      this.timezone = timezone;
      this.dateFormat = dateFormat;
      this.timeFormat = timeFormat;
      this.sitename = sitename;
      this.hideBlockedAcc = hideBlockedAcc;
      this.isUserRemove = isUserRemove;
      this.isSwiftCode = isSwiftCode;
      this.isSortCode = isSortCode;
      this.userTransferType = userTransferType;
      this.adminTransferType = adminTransferType;
      this.updatedAt = updatedAt;
      this.createdAt = createdAt;
    }
  
    static fromJson(json) {
      return new AppSettings(
        json.id,
        json.company1,
        json.company2,
        json.timezone,
        json.date_format,
        json.time_format,
        json.sitename,
        json.hide_blocked_acc,
        json.isUserRemove,
        json.isSwiftCode,
        json.isSortCode,
        json.userTransferType,
        json.adminTransferType,
        json.updated_at,
        json.created_at
      );
    }
  }
  
  export class AppSettingsResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new AppSettingsResponse(
        json.success,
        AppSettings.fromJson(json.data),
        json.message
      );
    }
  }
  