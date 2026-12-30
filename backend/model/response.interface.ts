export interface CustomResponse<T> {
    statusCode: number;
    msg?: string;
    data?: T;
}
