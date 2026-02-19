import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ApplicationData {
    id: bigint;
    resume?: Uint8Array;
    name: string;
    user: Principal;
    email: string;
    monthlySalary: bigint;
}
export interface ResumeFile {
    content: Uint8Array;
    size: bigint;
    mimeType: string;
    filename: string;
}
export interface backendInterface {
    getAllApplications(): Promise<Array<ApplicationData>>;
    getApplicationById(id: bigint): Promise<ApplicationData>;
    submitApplication(name: string, email: string, mobile: string, address: string, city: string, state: string, postalCode: string, education: string, industry: string, jobRole: string, experienceYears: bigint, resume: ResumeFile): Promise<{
        id: bigint;
    }>;
}
