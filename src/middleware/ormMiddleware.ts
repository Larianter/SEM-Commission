import { Request, Response, NextFunction } from 'express';
import { MikroORM, RequestContext } from '@mikro-orm/core';

export const ormMiddleware = (orm: MikroORM) =>
  (req: Request, res: Response, next: NextFunction) => {
    RequestContext.create(orm.em, next);
  };