export class StopEvent {
    startTime?: Date;
    endTime?: Date;
    duration?: string;
    equipment?: string;
    isAcknowledged?: boolean;
    category?: string;
    type?: string;
    cause?: string;
    otherCause?: string;
    comment?: string;
    template?:string;
    id?: string;
}

export interface EventQuery {
    id?: string;
    startTime: string;
    endTime: string;
    equipmentName: string;
    equipmentType: string;
}


export interface Equipment {
    id: string;
    name: string;
    type: string
}


export interface StopCause {
    parentName: string;
    name: string;
    enumSet: string
}


export interface StopType {
    parentName: string;
    name: string;
    enumSet: string
}

export interface EnumDetails {
    parentName: string;
    name: string;
    enumSet: string
}



export interface DepartmentModel{
    id?: any;
    departmentName: string;
    HOD: string;
    phone: string;
    email: string;
    employee:string
}


export interface EstimateModel{
    id?: any;
    estimateNumber: string;
    clientName: string;
    estimateBy: string;
    estimateDate: string;
    expiryDate: string;
    amount: string;
    status:string
}


export interface ExpenseModel{
    id?: any;
    purchaseDate: string;
    item: string;
    purchasedBy: string;
    paidBy: string;
    amount:string
}

export interface SalaryModel{
    id?: any;
    employeeId?: string;
    joiningDate?: string;
    name?: string;
    img?: string;
    designation?: string;
    emailId?: string;
    phoneNumber?: string;
    salary?: string;
    bonus?: string;
}