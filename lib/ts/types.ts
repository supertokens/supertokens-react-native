/* Copyright (c) 2020, VRAI Labs and/or its affiliates. All rights reserved.
 *
 * This software is licensed under the Apache License, Version 2.0 (the
 * "License") as published by the Apache Software Foundation.
 *
 * You may not use this file except in compliance with the License. You may
 * obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations
 * under the License.
 */

import OverrideableBuilder from "supertokens-js-override";

export type Event =
    | {
          action: "SIGN_OUT" | "REFRESH_SESSION" | "SESSION_CREATED";
      }
    | {
          action: "UNAUTHORISED";
          sessionExpiredOrRevoked: boolean;
      };

export type EventHandler = (event: Event) => void;

export type SessionStorage = {
    getItem(key: string): string | null | Promise<string | null>;
    setItem(key: string, value: string): void | Promise<void>;
    removeItem(key: string): void | Promise<void>;
};

export type InputType = {
    /** Storage for all persisted session values. Defaults to React Native AsyncStorage. */
    storage?: SessionStorage;
    enableDebugLogs?: boolean;
    apiDomain: string;
    apiBasePath?: string;
    sessionExpiredStatusCode?: number;
    autoAddCredentials?: boolean;
    tokenTransferMethod?: "cookie" | "header";
    /**
     * This specifies the maximum number of times the interceptor will attempt to refresh
     * the session  when a 401 Unauthorized response is received. If the number of retries
     * exceeds this limit, no further attempts will be made to refresh the session, and
     * and an error will be thrown.
     */
    maxRetryAttemptsForSessionRefresh?: number;
    sessionTokenBackendDomain?: string;
    preAPIHook?: (context: {
        action: "SIGN_OUT" | "REFRESH_SESSION";
        requestInit: RequestInit;
        url: string;
    }) => Promise<{ url: string; requestInit: RequestInit }>;
    onHandleEvent?: EventHandler;
    override?: {
        functions?: (
            originalImplementation: RecipeInterface,
            builder?: OverrideableBuilder<RecipeInterface>
        ) => RecipeInterface;
    };
};

export type NormalisedInputType = {
    storage?: SessionStorage;
    apiDomain: string;
    apiBasePath: string;
    sessionExpiredStatusCode: number;
    autoAddCredentials: boolean;
    tokenTransferMethod: string;
    maxRetryAttemptsForSessionRefresh: number;
    sessionTokenBackendDomain: string | undefined;
    preAPIHook: (context: {
        action: "SIGN_OUT" | "REFRESH_SESSION";
        requestInit: RequestInit;
        url: string;
    }) => Promise<{ url: string; requestInit: RequestInit }>;
    onHandleEvent: EventHandler;
    override: {
        functions: (
            originalImplementation: RecipeInterface,
            builder?: OverrideableBuilder<RecipeInterface>
        ) => RecipeInterface;
    };
};

export type PreAPIHookFunction = (context: {
    requestInit: RequestInit;
    url: string;
}) => Promise<{ url: string; requestInit: RequestInit }>;

export type RecipeInterface = {
    addFetchInterceptorsAndReturnModifiedFetch: (originalFetch: any, config: NormalisedInputType) => typeof fetch;

    addAxiosInterceptors: (axiosInstance: any, config: NormalisedInputType) => void;

    getUserId: (config: NormalisedInputType) => Promise<string>;

    getAccessTokenPayloadSecurely: (config: NormalisedInputType) => Promise<any>;

    doesSessionExist: (config: NormalisedInputType) => Promise<boolean>;

    signOut: (config: NormalisedInputType) => Promise<void>;

    shouldDoInterceptionBasedOnUrl(
        toCheckUrl: string,
        apiDomain: string,
        sessionTokenBackendDomain: string | undefined
    ): boolean;
};

export type IdRefreshTokenType =
    | {
          status: "NOT_EXISTS" | "MAY_EXIST";
      }
    | {
          status: "EXISTS";
          token: string;
      };

export type TokenType = "access" | "refresh";
