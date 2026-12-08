/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type UserMinFragment = { id: string };

export type UserFullFragment = { name: string, email: string };

export type GetUserQueryVariables = Exact<{
  full: boolean;
}>;


export type GetUserQuery = { user: UserMinFragment | null };
