export class UserAccountData {
    constructor(id, corporateAccount, isInternalApprove, isTba, isTbu, isOwt, isCard, isAuthRequest,
                companyName, corporateAccType, accountType, currency, accountNumber, externalReference,
                userId, corpUserId, corpRoles, description, initialBalance, allowDeposit, allowWithdraw,
                corpMaturityDate, paymentOption, otherAccount, payoutDay, status, createdAt, updatedAt,
                decimalPlaces, firstname, lastname, name, companyname) {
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
        return new UserAccountData(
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
            json.decimal_places,
            json.firstname,
            json.lastname,
            json.name,
            json.companyname
        );
    }
}

export class Transaction {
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
        return new Transaction(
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


export class PendingTransaction {
    constructor(id, txnId, currencyOne, currencyTwo, formAccNo, toAccNo, description,
        subject, debitCreditAmt,debitCredit,convertedAmount, transferFee,
         exchangeRate, status, createdAt, updatedAt, decimalPlaces) {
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
        this.convertedAmount = convertedAmount;
        this.transferFee = transferFee;
        this.exchangeRate = exchangeRate;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.decimalPlaces = decimalPlaces;
    }

    static fromJson(json) {
        return new PendingTransaction(
            json.id,
            json.txn_id,
            json.currency_one,
            json.currency_two,
            json.form_acc_no,
            json.to_acc_no,
            json.description,
            json.subject,
            json.debit_credit_amt,
            json.debit_credit,
            json.converted_amt,
            json.transfer_fee,
            json.exchange_rate,
            json.status,
            json.created_at,
            json.updated_at,
            json.decimal_places
        );
    }
}


export class SpecificUserTransResponse {
    constructor(success, userAccounts, completedTransactions, pendingTransactions, message) {
        this.success = success;
        this.userAccounts = userAccounts;
        this.completedTransactions = completedTransactions;
        this.pendingTransactions = pendingTransactions;
        this.message = message;
    }

    static fromJson(json) {
        return new SpecificUserTransResponse(
            json.success,
            json.data?.user_accounts?.map(UserAccountData.fromJson) || [],
            json.data?.completed_transactions?.map(Transaction.fromJson) || [],
            json.data?.pending_transactions?.map(PendingTransaction.fromJson) || [],
            json.message
        );
    }
}
