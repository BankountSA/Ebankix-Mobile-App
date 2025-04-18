export class IwtAccountData {
    constructor(
        id,
        corporateAccount,
        isInternalApprove,
        isTba,
        isTbu,
        isOwt,
        isCard,
        isAuthRequest,
        companyName,
        corporateAccType,
        accountType,
        currency,
        accountNumber,
        externalReference,
        userId,
        corpUserId,
        corpRoles,
        description,
        initialBalance,
        allowDeposit,
        allowWithdraw,
        corpMaturityDate,
        paymentOption,
        otherAccount,
        payoutDay,
        status,
        createdAt,
        updatedAt,
        decimalPlaces
    ) {
        this.id = id;
        this.corporateAccount = corporateAccount;
        this.isInternalApprove = isInternalApprove;
        this.isTba = isTba;
        this.isTbu = isTbu;
        this.isOwt = isOwt;
        this.isCard = isCard;
        this.isAuthRequest = isAuthRequest;
        this.companyName = companyName;
        this.corporateAccType = corporateAccType;
        this.accountType = accountType;
        this.currency = currency;
        this.accountNumber = accountNumber;
        this.externalReference = externalReference;
        this.userId = userId;
        this.corpUserId = corpUserId;
        this.corpRoles = corpRoles;
        this.description = description;
        this.initialBalance = initialBalance;
        this.allowDeposit = allowDeposit;
        this.allowWithdraw = allowWithdraw;
        this.corpMaturityDate = corpMaturityDate;
        this.paymentOption = paymentOption;
        this.otherAccount = otherAccount;
        this.payoutDay = payoutDay;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.decimalPlaces = decimalPlaces;
    }

    static fromJson(json) {
        return new IwtAccountData(
            json.id,
            json.corporate_account,
            json.is_internal_approve,
            json.is_tba,
            json.is_tbu,
            json.is_owt,
            json.is_card,
            json.is_auth_request,
            json.company_name,
            json.corporate_acc_type,
            json.account_type,
            json.currency,
            json.account_number,
            json.external_reference,
            json.user_id,
            json.corp_user_id,
            json.corp_roles,
            json.description,
            json.initial_balance,
            json.allow_deposit,
            json.allow_withdraw,
            json.corp_maturity_date,
            json.payment_option,
            json.other_account,
            json.payout_day,
            json.status,
            json.created_at,
            json.updated_at,
            json.decimal_places
        );
    }
}

export class IwtAccountResponse {
    constructor(success, userAccounts, message) {
        this.success = success;
        this.userAccounts = userAccounts;
        this.message = message;
    }

    static fromJson(json) {
        return new IwtAccountResponse(
            json.success,
            json.data.user_accounts.map(IwtAccountData.fromJson),
            json.message
        );
    }
}