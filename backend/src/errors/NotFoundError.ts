import ApiError from './ApiError';

export default class NotFoundError extends ApiError {
  constructor(message = 'Not Found') {
    super(404, message);
  }
}
