export class TBAData {
  constructor(requestId, fromAccount, toAccount, currencyOne, currencyTwo, amount, fee, convertedAmount, description) {
    this.requestId = requestId;
    this.fromAccount = fromAccount;
    this.toAccount = toAccount;
    this.currencyOne = currencyOne;
    this.currencyTwo = currencyTwo;
    this.amount = amount;
    this.fee = fee;
    this.convertedAmount = convertedAmount;
    this.description = description;
  }

  static fromJson(json) {
    return new TBAData(
      json.request_id,
      json.from_account,
      json.to_account,
      json.currency_one,
      json.currency_two,
      json.amount,
      json.fee,
      json.converted_amount,
      json.description
    );
  }
}

export class TBAResponse {
  constructor(success, data, message) {
    this.success = success;
    this.data = data;
    this.message = message;
  }

  static fromJson(json) {
    return new TBAResponse(
      json.success,
      TBAData.fromJson(json.data),
      json.message
    );
  }
}
