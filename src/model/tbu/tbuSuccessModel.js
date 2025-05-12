export class TBUData {
    constructor(requestId, fromAccount, toAccount, username, supportDoc, currencyOne, currencyTwo, amount, fee, convertedAmount, description) {
        this.requestId = requestId;
        this.fromAccount = fromAccount;
        this.toAccount = toAccount;
        this.username = username;
        this.supportDoc = supportDoc;
        this.currencyOne = currencyOne;
        this.currencyTwo = currencyTwo;
        this.amount = amount;
        this.fee = fee;
        this.convertedAmount = convertedAmount;
        this.description = description;
    }

    static fromJson(json) {
        return new TBUData(
            json.request_id,
            json.from_account,
            json.to_account,
            json.username,
            json.support_doc,
            json.currency_one,
            json.currency_two,
            json.amount,
            json.fee,
            json.converted_amount,
            json.description
        );
    }
}


export class TBUResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new TBUResponse(
            json.success,
            TBUData.fromJson(json.data),
            json.message
        );
    }
}
