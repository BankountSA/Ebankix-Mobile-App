export class CorporateAccount {
    constructor(id, corporateAccount, userId, accountType, currency, companyName, corporateAccType, status) {
        this.id = id;
        this.corporateAccount = corporateAccount;
        this.userId = userId;
        this.accountType = accountType;
        this.currency = currency;
        this.companyName = companyName;
        this.corporateAccType = corporateAccType;
        this.status = status;
    }

    static fromJson(json) {
        return new CorporateAccount(
            json.id,
            json.corporate_account,
            json.user_id,
            json.account_type,
            json.currency,
            json.company_name,
            json.corporate_acc_type,
            json.status
        );
    }
}

export class CorporateAccountRequestResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new CorporateAccountRequestResponse(
            json.success,
            json.data ? CorporateAccount.fromJson(json.data) : null,
            json.message
        );
    }
}
