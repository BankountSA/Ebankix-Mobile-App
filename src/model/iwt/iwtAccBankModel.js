export class AccountDetails {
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
        updatedAt,
        username,
        fullname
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
        this.allowDeposit = allowDeposit;
        this.allowWithdraw = allowWithdraw;
        this.corpMaturityDate = corpMaturityDate ? new Date(corpMaturityDate) : null;
        this.paymentOption = paymentOption;
        this.otherAccount = otherAccount;
        this.payoutDay = payoutDay;
        this.status = status;
        this.isIban = isIban;
        this.createdAt = new Date(createdAt);
        this.updatedAt = new Date(updatedAt);
        this.username = username;
        this.fullname = fullname;
    }

    static fromJson(json) {
        return new AccountDetails(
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
            json.updated_at,
            json.username,
            json.fullname
        );
    }
}

export class BankDetails {
    constructor(
        id,
        enableIwt,
        currency,
        bankSwiftCode,
        bankName,
        bankAddress,
        bankLocation,
        bankCountry,
        bankSortCode,
        custAccName,
        custAddress1,
        custAddress2,
        custCity,
        custState,
        custCountry,
        custIban,
        intermediaryBank,
        interSwiftCode,
        interBankName,
        interBankAddress,
        interBankLocation,
        interBankCountry,
        interBankSortCode,
        interBankIban,
        additionalInstructions,
        status,
        createdAt,
        updatedAt
    ) {
        this.id = id;
        this.enableIwt = enableIwt;
        this.currency = currency;
        this.bankSwiftCode = bankSwiftCode;
        this.bankName = bankName;
        this.bankAddress = bankAddress;
        this.bankLocation = bankLocation;
        this.bankCountry = bankCountry;
        this.bankSortCode = bankSortCode;
        this.custAccName = custAccName;
        this.custAddress1 = custAddress1;
        this.custAddress2 = custAddress2;
        this.custCity = custCity;
        this.custState = custState;
        this.custCountry = custCountry;
        this.custIban = custIban;
        this.intermediaryBank = intermediaryBank;
        this.interSwiftCode = interSwiftCode;
        this.interBankName = interBankName;
        this.interBankAddress = interBankAddress;
        this.interBankLocation = interBankLocation;
        this.interBankCountry = interBankCountry;
        this.interBankSortCode = interBankSortCode;
        this.interBankIban = interBankIban;
        this.additionalInstructions = additionalInstructions;
        this.status = status;
        this.createdAt = new Date(createdAt);
        this.updatedAt = new Date(updatedAt);
    }

    static fromJson(json) {
        return new BankDetails(
            json.id,
            json.enable_iwt,
            json.currency,
            json.bank_swift_code,
            json.bank_name,
            json.bank_address,
            json.bank_location,
            json.bank_country,
            json.bank_sort_code,
            json.cust_acc_name,
            json.cust_address1,
            json.cust_address2,
            json.cust_city,
            json.cust_state,
            json.cust_country,
            json.cust_iban,
            json.intermediary_bank,
            json.inter_swift_code,
            json.inter_bank_name,
            json.inter_bank_address,
            json.inter_bank_location,
            json.inter_bank_country,
            json.inter_bank_sort_code,
            json.inter_bank_iban,
            json.additional_instructions,
            json.status,
            json.created_at,
            json.updated_at
        );
    }
}

export class IWTAccountBankResponse {
    constructor(success, account, bank, message) {
        this.success = success;
        this.account = account;
        this.bank = bank;
        this.message = message;
    }

    static fromJson(json) {
        return new IWTAccountBankResponse(
            json.success,
            json.data?.account ? AccountDetails.fromJson(json.data.account) : null,
            json.data?.bank ? BankDetails.fromJson(json.data.bank) : null,
            json.message
        );
    }
}
