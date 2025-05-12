export class AccountSummary {
    constructor(currency, decimalPlaces, totalBalance, futureBalance, tbaPending, tbuPending, owtPending, totalPendingTransaction, accountTypes) {
        this.currency = currency;
        this.decimalPlaces = decimalPlaces;
        this.totalBalance = totalBalance;
        this.futureBalance = futureBalance;
        this.tbaPending = tbaPending;
        this.tbuPending = tbuPending;
        this.owtPending = owtPending;
        this.totalPendingTransaction = totalPendingTransaction;
        this.accountTypes = accountTypes;
    }

    static fromJson(json) {
        return new AccountSummary(
            json.currency,
            json.decimal_places,
            json.total_balance,
            json.future_balance,
            json.tba_pending,
            json.tbu_pending,
            json.owt_pending,
            json.total_pending_transaction,
            json.account_types ? json.account_types.map(AccountType.fromJson) : []
        );
    }
}

export class AccountType {
    constructor(type, totalBalance, accountCount) {
        this.type = type;
        this.totalBalance = totalBalance;
        this.accountCount = accountCount;
    }

    static fromJson(json) {
        return new AccountType(
            json.type,
            json.total_balance,
            json.account_count
        );
    }
}

export class CompletedTransaction {
    constructor(id, requestId, txnId, accNumber, currency, subject, description, debitCreditAmt,
                debitCredit, balance, status, createdAt, updatedAt, decimalPlaces) {
        this.id = id;
        this.requestId = requestId;
        this.txnId = txnId;
        this.accNumber = accNumber;
        this.currency = currency;
        this.subject = subject;
        this.description = description;
        this.debitCreditAmt = debitCreditAmt;
        this.debitCredit = debitCredit;
        this.balance = balance;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.decimalPlaces = decimalPlaces;
    }

    static fromJson(json) {
        return new CompletedTransaction(
            json.id,
            json.request_id,
            json.txn_id,
            json.acc_number,
            json.currency,
            json.subject,
            json.description,
            json.debit_credit_amt,
            json.debit_credit,
            json.balance,
            json.status,
            json.created_at,
            json.updated_at,
            json.decimal_places
        );
    }
}

export class UserAccounts {
    constructor(id, corporateAccount, isInternalApprove, isTba, isTbu, isOwt, isCard, isAuthRequest, companyName,
                corporateAccType, accountType, currency, accountNumber, externalReference,
                userId, corpUserId, corpRoles, description, initialBalance, allowDeposit, allowWithdraw,
                corpMaturityDate, paymentOption, otherAccount, payoutDay, status, createdAt, updatedAt,
                decimalPlaces, firstName, lastName, name, companyNamee) {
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
        this.firstName = firstName;
        this.lastName = lastName;
        this.name = name;
        this.companyNamee = companyNamee;


  
    }

    static fromJson(json) {
        return new UserAccounts(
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
            parseFloat(json.initial_balance) || 0,  
            json.allow_deposit,
            json.allow_withdraw,
            json.corp_maturity_date,
            json.payment_option,
            json.other_account,
            json.payout_day,
            json.status,
            json.created_at,
            json.updated_at,
            json.decimal_places,
            json.firstname,
            json.lastname,
            json.name,
            json.companyname
        );
    }
}

export class AllAccTransactionResponse {
    constructor(success, userAccounts, completedTransactions, accountSummary, message) {
        this.success = success;
        this.userAccounts = userAccounts;
        this.completedTransactions = completedTransactions;
        this.accountSummary = accountSummary;
        this.message = message;
    }

    static fromJson(json) {
        return new AllAccTransactionResponse(
            json.success,
            json.data?.user_accounts?.map(UserAccounts.fromJson) || [],
            json.data?.completed_transactions?.map(CompletedTransaction.fromJson) || [],
            json.data?.account_summary?.map(AccountSummary.fromJson) || [],
            json.message
        );
    }
}
