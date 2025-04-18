export class NotificationSettings {
  constructor(
    id, userId, internalNotificationWhenExecuted, internalNotificationWhenCancel,
    internalNotificationWhenReceivedTransfer, emailNotificationWhenNewsPublished,
    emailNotificationWhenFundAdded, emailNotificationWhenInternalMessage,
    emailNotificationWhenLoginFails, createdAt, updatedAt
  ) {
    this.id = id;
    this.userId = userId;
    this.internalNotificationWhenExecuted = internalNotificationWhenExecuted;
    this.internalNotificationWhenCancel = internalNotificationWhenCancel;
    this.internalNotificationWhenReceivedTransfer = internalNotificationWhenReceivedTransfer;
    this.emailNotificationWhenNewsPublished = emailNotificationWhenNewsPublished;
    this.emailNotificationWhenFundAdded = emailNotificationWhenFundAdded;
    this.emailNotificationWhenInternalMessage = emailNotificationWhenInternalMessage;
    this.emailNotificationWhenLoginFails = emailNotificationWhenLoginFails;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromJson(json) {
    return new NotificationSettings(
      json.id,
      json.user_id,
      json.internal_notification_when_executed,
      json.internal_notification_when_cancel,
      json.internal_notification_when_received_transfer,
      json.email_notification_when_news_published,
      json.email_notification_when_fund_added,
      json.email_notification_when_internal_message,
      json.email_notification_when_login_fails,
      json.created_at,
      json.updated_at
    );
  }
}

export class SettingsResponse {
  constructor(success, settings, message) {
    this.success = success;
    this.settings = settings;
    this.message = message;
  }

  static fromJson(json) {
    return new SettingsResponse(
      json.success,
      json.data ? NotificationSettings.fromJson(json.data) : null,
      json.message
    );
  }
}
