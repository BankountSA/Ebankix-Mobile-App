export class Currency {
    constructor(
      id,
      name,
      symbol,
      type,
      makerFee,
      takerFee,
      decimalPlaces,
      network,
      imageUrl
    ) {
      this.id = id;
      this.name = name;
      this.symbol = symbol;
      this.type = type;
      this.makerFee = makerFee;
      this.takerFee = takerFee;
      this.decimalPlaces = decimalPlaces;
      this.network = network;
      this.imageUrl = imageUrl;
    }
  
    static fromJson(json) {
      return new Currency(
        json.id,
        json.name,
        json.symbol,
        json.type,
        json.maker_fee,
        json.taker_fee,
        json.decimal_places,
        json.network,
        json.image_url
      );
    }
  }
  
  export class CurrencyListResponse {
    constructor(success, data, message) {
      this.success = success;
      this.data = data;
      this.message = message;
    }
  
    static fromJson(json) {
      return new CurrencyListResponse(
        json.success,
        json.data ? json.data.map(Currency.fromJson) : [],
        json.message
      );
    }
  }
  