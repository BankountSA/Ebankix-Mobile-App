export class User {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }

    static fromJson(json) {
        return new User(json.id, json.name);
    }
}

export class AccountType {
    constructor(
        id, corporateAccount, currency, accountType, accNoGeneration, addPrefix, prefix,
        monthlyMaintenance, monthlyFeeAmount, minBalance, minBalLimitAmt, minBalFeeAmt, minBalDayCharge,
        lineCredit, creditLimitAmt, creditAnnualInterestRate, creditMethod, creditChargePeriod, creditChargeDay,
        interestGenerating, intAnnualInterestRate, interestMethod, interestPayoutPeriod, interestPayoutDay,
        status, createdAt, updatedAt
    ) {
        this.id = id;
        this.corporateAccount = corporateAccount;
        this.currency = currency;
        this.accountType = accountType;
        this.accNoGeneration = accNoGeneration;
        this.addPrefix = addPrefix;
        this.prefix = prefix;
        this.monthlyMaintenance = monthlyMaintenance;
        this.monthlyFeeAmount = monthlyFeeAmount;
        this.minBalance = minBalance;
        this.minBalLimitAmt = minBalLimitAmt;
        this.minBalFeeAmt = minBalFeeAmt;
        this.minBalDayCharge = minBalDayCharge;
        this.lineCredit = lineCredit;
        this.creditLimitAmt = creditLimitAmt;
        this.creditAnnualInterestRate = creditAnnualInterestRate;
        this.creditMethod = creditMethod;
        this.creditChargePeriod = creditChargePeriod;
        this.creditChargeDay = creditChargeDay;
        this.interestGenerating = interestGenerating;
        this.intAnnualInterestRate = intAnnualInterestRate;
        this.interestMethod = interestMethod;
        this.interestPayoutPeriod = interestPayoutPeriod;
        this.interestPayoutDay = interestPayoutDay;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    static fromJson(json) {
        return new AccountType(
            json.id, json.corporate_account, json.currency, json.account_type, json.acc_no_generation,
            json.add_prefix, json.prefix, json.monthly_maintenance, json.monthly_fee_amount,
            json.min_balance, json.min_bal_limit_amt, json.min_bal_fee_amt, json.min_bal_day_charge,
            json.line_credit, json.credit_limit_amt, json.credit_annual_interest_rate,
            json.credit_method, json.credit_charge_period, json.credit_charge_day,
            json.interest_generating, json.int_annual_interest_rate, json.interest_method,
            json.interest_payout_period, json.interest_payout_day, json.status,
            json.created_at, json.updated_at
        );
    }
}

export class CorporateProfile {
    constructor(id, companyName) {
        this.id = id;
        this.companyName = companyName;
    }

    static fromJson(json) {
        return new CorporateProfile(json.id, json.companyname);
    }
}

export class CorporateAccountType {
    constructor(id, name, currency, prefix) {
        this.id = id;
        this.name = name;
        this.currency = currency;
        this.prefix = prefix;
    }

    static fromJson(json) {
        return new CorporateAccountType(json.id, json.name, json.currency, json.prefix);
    }
}

export class CorporateRole {
    constructor(id, corpRoleName) {
        this.id = id;
        this.corpRoleName = corpRoleName;
    }

    static fromJson(json) {
        return new CorporateRole(json.id, json.corprole_name);
    }
}

export class AccountDetailsResponse {
    constructor(success, user, accountTypes, corpProfiles, corpAccountTypes, corpRoles, message) {
        this.success = success;
        this.user = user;
        this.accountTypes = accountTypes;
        this.corpProfiles = corpProfiles;
        this.corpAccountTypes = corpAccountTypes;
        this.corpRoles = corpRoles;
        this.message = message;
    }

    static fromJson(json) {
        return new AccountDetailsResponse(
            json.success,
            json.data ? User.fromJson(json.data.users) : null,
            json.data.account_type ? json.data.account_type.map(AccountType.fromJson) : [],
            json.data.corp_profiles ? json.data.corp_profiles.map(CorporateProfile.fromJson) : [],
            json.data.corpaccount_type ? json.data.corpaccount_type.map(CorporateAccountType.fromJson) : [],
            json.data.corp_roles ? json.data.corp_roles.map(CorporateRole.fromJson) : [],
            json.message
        );
    }
}
