export class UserAccount {
    constructor(
        id, corporateAccount, isInternalApprove, isTba, isTbu, isOwt, isCard, isAuthRequest,
        companyName, corporateAccType, accountType, currency, accountNumber, externalReference,
        userId, corpUserId, corpRoles, description, initialBalance, allowDeposit, allowWithdraw,
        corpMaturityDate, paymentOption, otherAccount, payoutDay, status, createdAt, updatedAt,
        decimalPlaces, firstname, lastname, name, companyname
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
        this.firstname = firstname;
        this.lastname = lastname;
        this.name = name;
        this.companyname = companyname;
    }

    static fromJson(json) {
        return new UserAccount(
            json.id, json.corporate_account, json.is_internal_approve, json.is_tba, json.is_tbu,
            json.is_owt, json.is_card, json.is_auth_request, json.company_name, json.corporate_acc_type,
            json.account_type, json.currency, json.account_number, json.external_reference, json.user_id,
            json.corp_user_id, json.corp_roles, json.description, json.initial_balance, json.allow_deposit,
            json.allow_withdraw, json.corp_maturity_date, json.payment_option, json.other_account,
            json.payout_day, json.status, json.created_at, json.updated_at, json.decimal_places,
            json.firstname, json.lastname, json.name, json.companyname
        );
    }
}

export class RecentTransaction {
    constructor(
        id, txnId, currencyOne, currencyTwo, formAccNo, toAccNo, description, subject, debitCreditAmt,
        debitCredit, convertedAmt, transferFee, exchangeRate, status, createdAt, updatedAt, decimalPlaces
    ) {
        this.id = id;
        this.txnId = txnId;
        this.currencyOne = currencyOne;
        this.currencyTwo = currencyTwo;
        this.formAccNo = formAccNo;
        this.toAccNo = toAccNo;
        this.description = description;
        this.subject = subject;
        this.debitCreditAmt = debitCreditAmt;
        this.debitCredit = debitCredit;
        this.convertedAmt = convertedAmt;
        this.transferFee = transferFee;
        this.exchangeRate = exchangeRate;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.decimalPlaces = decimalPlaces;
    }

    static fromJson(json) {
        return new RecentTransaction(
            json.id, json.txn_id, json.currency_one, json.currency_two, json.form_acc_no, json.to_acc_no,
            json.description, json.subject, json.debit_credit_amt, json.debit_credit, json.converted_amt,
            json.transfer_fee, json.exchange_rate, json.status, json.created_at, json.updated_at, json.decimal_places
        );
    }
}

export class DashboardResponse {
    constructor(success, user, email, userAccounts, recentTransactions, message) {
        this.success = success;
        this.user = user;
        this.email = email;
        this.userAccounts = userAccounts;
        this.recentTransactions = recentTransactions;
        this.message = message;
    }

    static fromJson(json) {
        return new DashboardResponse(
            json.success,
            json.data?.user,
            json.data?.email,
            json.data?.user_accounts ? json.data.user_accounts.map(UserAccount.fromJson) : [],
            json.data?.recent_transactions ? json.data.recent_transactions.map(RecentTransaction.fromJson) : [],
            json.message
        );
    }
}

