import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';

import { Doctor } from '../doctor/doctor.entity';
import { Hospital } from '../hospital/hospital.entity';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepo: Repository<Doctor>,

    @InjectRepository(Hospital)
    private readonly hospitalRepo: Repository<Hospital>,
  ) {}

  async search(q = '', city?: string) {
    const query = q.trim();

    if (!query) {
      return {
        doctors: [],
        hospitals: [],
        labs: [],
        medicines: [],
        symptoms: [],
      };
    }

    const doctors = await this.doctorRepo.find({
      where: [
        { doctorName: ILike(`%${query}%`) },
        { specialization: ILike(`%${query}%`) },
      ],
      relations: { hospital: true },
      take: 6,
    });

    const hospitals = await this.hospitalRepo.find({
      where: [
        { hospitalName: ILike(`%${query}%`) },
        { city: ILike(`%${city || query}%`) },
      ],
      take: 6,
    });

    return {
      doctors: doctors.map((doctor) => ({
        id: doctor.id,
        type: 'DOCTOR',
        title: doctor.doctorName,
        subtitle: doctor.specialization,
        route: `/provider/doctor/${doctor.id}`,
      })),

      hospitals: hospitals.map((hospital) => ({
        id: hospital.id,
        type: 'HOSPITAL',
        title: hospital.hospitalName,
        subtitle: hospital.city,
        route: `/provider/hospital/${hospital.id}`,
      })),

      labs: mockLabs(query),
      medicines: mockMedicines(query),
      symptoms: mockSymptoms(query),
    };
  }
}

function mockLabs(query: string) {
  const labs = ['CBC Test', 'Blood Sugar', 'Lipid Profile', 'Thyroid Profile'];
  return labs
    .filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    .map((item) => ({
      id: item,
      type: 'LAB',
      title: item,
      subtitle: 'Lab Test',
      route: '/patient/lab-tests',
    }));
}

function mockMedicines(query: string) {
  const medicines = ['Paracetamol', 'Dolo 650', 'Vitamin D', 'Pantoprazole'];
  return medicines
    .filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    .map((item) => ({
      id: item,
      type: 'MEDICINE',
      title: item,
      subtitle: 'Medicine',
      route: '/patient/pharmacy',
    }));
}

function mockSymptoms(query: string) {
  const symptoms = ['Fever', 'Cough', 'Headache', 'Chest Pain'];
  return symptoms
    .filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    .map((item) => ({
      id: item,
      type: 'SYMPTOM',
      title: item,
      subtitle: 'Symptom Checker',
      route: '/symptom-checker',
    }));
}
