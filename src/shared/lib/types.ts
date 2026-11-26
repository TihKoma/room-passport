// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TAnyObject = Record<string, any>;
export type TNullable<T> = { [key in keyof T]: T[key] | null };

/*
 * экспериментируем с "брендированными" типами, немного о том как это работает
 * https://www.learningtypescript.com/articles/branded-types
 */
declare const __brand: unique symbol;
type Brand<B> = { [__brand]: B };
export type Branded<T, B> = T & Brand<B>;
