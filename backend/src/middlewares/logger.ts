import winston from 'winston';
import expressWinston from 'express-winston';
import path from 'path';

const logsDir = process.cwd();

const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({ filename: path.join(logsDir, 'request.log') }),
  ],
  format: winston.format.json(),
  meta: true,
  msg: '{{req.method}} {{req.url}} {{res.statusCode}} - {{res.responseTime}}ms',
  expressFormat: false,
  colorize: false,
});

const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({ filename: path.join(logsDir, 'error.log') }),
  ],
  format: winston.format.json(),
});

export { requestLogger, errorLogger };
