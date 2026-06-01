

export interface Istu{
    id: string;
    name: string;
    course: string;
    email: string;
    contact: string;
}

export interface Ires<T>{
    msg:string;
    data:T
}