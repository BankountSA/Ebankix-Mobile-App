class UnauthorisedException extends Error {
    constructor(message) {
      super(message);
      this.name = 'UnauthorisedException';
    }
  }
  
class BadRequestException extends Error {
    constructor(errorResponse) {
        const message = typeof errorResponse === 'string'
            ? errorResponse
            : errorResponse?.message || 'Bad Request';
        super(message);
        this.name = 'BadRequestException';
        this.data = errorResponse?.data;
    }
}

  

  class NotFoundException extends Error {
    constructor(message) {
      super(message);
      this.name = 'NotFoundException';
    }
  }
  

  class ServerException extends Error {
    constructor(message) {
      super(message);
      this.name = 'ServerException';
    }
  }
  
  class FetchDataException extends Error {
    constructor(message) {
      super(message);
      this.name = 'FetchDataException';
    }
  }
  
  export { UnauthorisedException, NotFoundException, ServerException, FetchDataException , BadRequestException};
  