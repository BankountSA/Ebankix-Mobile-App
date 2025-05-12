export class AccDetails {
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
        paymentReference,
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
        isIban,
        createdAt,
        updatedAt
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
        this.paymentReference = paymentReference;
        this.externalReference = externalReference;
        this.userId = userId;
        this.corpUserId = corpUserId;
        this.corpRoles = corpRoles;
        this.description = description;
        this.initialBalance = parseFloat(initialBalance);
        this.allowDeposit = allowDeposit === "yes";
        this.allowWithdraw = allowWithdraw === "yes";
        this.corpMaturityDate = corpMaturityDate ? new Date(corpMaturityDate) : null;
        this.paymentOption = paymentOption;
        this.otherAccount = otherAccount;
        this.payoutDay = payoutDay;
        this.status = status;
        this.isIban = isIban === "yes";
        this.createdAt = new Date(createdAt);
        this.updatedAt = new Date(updatedAt);
    }

    static fromJson(json) {
        return new AccDetails(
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
            json.payment_reference,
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
            json.is_iban,
            json.created_at,
            json.updated_at
        );
    }
}

export class GenerateUniquePaymentResponse {
    constructor(success, account, message) {
        this.success = success;
        this.account = account;
        this.message = message;
    }

    static fromJson(json) {
        return new GenerateUniquePaymentResponse(
            json.success,
            json.data ? AccDetails.fromJson(json.data) : null,
            json.message
        );
    }
}
