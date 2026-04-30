class UnauthorisedException extends Error {
    constructor(message) {
      super(message);
      this.name = 'UnauthorisedException';
    }
  }
  
// class BadRequestException extends Error {
//     constructor(errorResponse) {
//         const message = typeof errorResponse === 'string'
//             ? errorResponse
//             : errorResponse?.message;
//         super(message);
//         this.name = 'BadRequestException';
//         this.data = errorResponse?.data;
//     }
// }

class BadRequestException extends Error {
  constructor(errorResponse) {
    const message =
      typeof errorResponse === 'string'
        ? errorResponse
        : errorResponse?.message || 'Bad Request';

    super(message);
    this.name = 'BadRequestException';
    this.data = errorResponse?.data ?? {}; // Keep it predictable
  }

  /**
   * Extract the first error message from the data field (validation error).
   * Assumes data is an object with field keys mapping to error arrays or strings.
   */
  getFirstErrorMessage() {
    if (typeof this.data === 'string') return this.data;

    for (const key in this.data) {
      const val = this.data[key];
      if (Array.isArray(val)) {
        return val[0]; // First validation error
      }
      if (typeof val === 'string') {
        return val;
      }
    }
    return null;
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
  