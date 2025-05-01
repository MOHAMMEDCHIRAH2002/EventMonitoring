export interface Result<T> {
    value?: T;
    error?: string;
    isSuccess: boolean;
}

export interface DataBusMsg<T> {
    type: string;
    name: string,
    
    value: T
}

export type SideAction<T> = (arg: T) => void;
export type SideFunc<T,U> = (arg: T) => U;
export type SideFuncOne<T> = (arg: T) => T;

export interface Constructable<T> {
    new (...args: any[]): T;  // Constructor signature
    // Optional static method example        
}
