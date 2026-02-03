// 定义应用所需的数据类型

export interface Participant {
  id: number;
  rank: number;
  name: string;
  distance: string;
  time: string;
  pace: string;
  category: string;
}

export interface FormData {
  name: string;
  email: string;
  phone: string;
  age: number;
  distance: '5km' | '10km';
  emergencyContact: string;
  emergencyPhone: string;
  medicalConditions: string;
  termsAccepted: boolean;
}

export interface RunningEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  distances: string[];
  registrationDeadline: string;
  description: string;
  donationPerRunner: number;
  beneficiaries: string[];
}