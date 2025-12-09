type Role = "student" | "teacher" | "admin"
interface User{
    id: number
    name: string
    role: Role
    email?: string
}
type ApiResponse<T> = {data?:T,error?:string};
