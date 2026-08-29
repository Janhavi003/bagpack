export type TripType = 'Weekend' | 'Business' | 'Beach' | 'Hiking' | 'Camping' | 'International' | 'Gym' | 'Custom';
export type Priority = 'Low' | 'Normal' | 'High';
export interface PackingItem { id:string; categoryId:string; name:string; quantity:number; notes:string; priority:Priority; packed:boolean; createdAt:string; updatedAt:string; }
export interface Category { id:string; listId:string; name:string; order:number; }
export interface PackingList { id:string; name:string; userId:string; destination:string; tripType:TripType; startDate:string; endDate:string; description:string; createdAt:string; updatedAt:string; }
export interface Template { id:string; name:string; description:string; tripType:TripType; categories:{name:string;items:{name:string;quantity?:number;priority?:Priority;notes?:string}[]}[]; }
export interface AppData { lists:PackingList[]; categories:Category[]; items:PackingItem[]; }
export interface LocalAccount { username: string; passwordHash: string; salt: string; createdAt: string; }
export interface AuthSession { username: string; }
