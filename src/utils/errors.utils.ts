import { NextFunction, Request, Response } from 'express';

// Unknown route
export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'Route not found' });
}

// Invalid JSON body or unexpected error
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'Invalid JSON body' });
    return;
  }
  res.status(500).json({ error: 'Internal server error' });
}
