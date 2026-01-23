import { Options } from "@mikro-orm/core";

export interface DbConfigProviderInterface {
    getConfig(): Options;
}