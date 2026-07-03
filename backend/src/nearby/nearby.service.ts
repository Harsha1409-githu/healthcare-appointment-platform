import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';

import { Doctor } from '../doctor/doctor.entity';
import { Hospital } from '../hospital/hospital.entity';

type NearbyType = 'DOCTOR' | 'HOSPITAL' | 'LAB' | 'PHARMACY' | 'RADIOLOGY';

@Injectable()
export class NearbyService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepo: Repository<Doctor>,

    @InjectRepository(Hospital)
    private readonly hospitalRepo: Repository<Hospital>,
  ) {}

  async findNearby(type: NearbyType, city?: string) {
    if (!type) {
      throw new BadRequestException('type is required');
    }

    switch (type) {
      case 'DOCTOR':
        return this.findDoctors(city);

      case 'HOSPITAL':
        return this.findHospitals(city);

      case 'LAB':
        return this.mockLabs(city);

      case 'PHARMACY':
        return this.mockPharmacies(city);

      case 'RADIOLOGY':
        return this.mockRadiology(city);

      default:
        throw new BadRequestException('Invalid nearby type');
    }
  }

  private async findDoctors(city?: string) {
    const doctors = await this.doctorRepo.find({
      where: city
        ? [
            { city: ILike(`%${city}%`) },
            { hospital: { city: ILike(`%${city}%`) } },
          ]
        : {},
      relations: {
        hospital: true,
      },
      take: 10,
    });

    return doctors.map((doctor) => ({
      id: doctor.id,
      type: 'DOCTOR',
      name: doctor.doctorName,
      subtitle: doctor.specialization,
      city: doctor.city || doctor.hospital?.city,
      area: doctor.hospital?.address,
      rating: 4.7,
      distance: 'Nearby',
      image: doctor.profileImage,
      meta: {
        fee: doctor.consultationFee,
        experience: doctor.experience,
        hospitalName: doctor.hospital?.hospitalName,
      },
    }));
  }

  private async findHospitals(city?: string) {
    const hospitals = await this.hospitalRepo.find({
      where: city
        ? {
            city: ILike(`%${city}%`),
          }
        : {},
      take: 10,
    });

    return hospitals.map((hospital) => ({
      id: hospital.id,
      type: 'HOSPITAL',
      name: hospital.hospitalName,
      subtitle: 'Hospital',
      city: hospital.city,
      area: hospital.address,
      rating: 4.6,
      distance: 'Nearby',
      image: hospital.profileImage,
      meta: {
        mobile: hospital.mobile,
        state: hospital.state,
      },
    }));
  }

  private mockLabs(city?: string) {
    return [
      {
        id: 'apollo-diagnostics',
        type: 'LAB',
        name: 'Apollo Diagnostics',
        subtitle: 'Lab Tests at Home',
        city: city || 'Chennai',
        area: 'Anna Nagar',
        rating: 4.8,
        distance: '2.1 km',
        meta: {
          reportTime: '24 hrs',
          homeCollection: true,
        },
      },
      {
        id: 'thyrocare',
        type: 'LAB',
        name: 'Thyrocare',
        subtitle: 'Certified Lab Partner',
        city: city || 'Chennai',
        area: 'T. Nagar',
        rating: 4.7,
        distance: '3.4 km',
        meta: {
          reportTime: '24 hrs',
          homeCollection: true,
        },
      },
    ];
  }

  private mockPharmacies(city?: string) {
    return [
      {
        id: 'medplus',
        type: 'PHARMACY',
        name: 'MedPlus Pharmacy',
        subtitle: 'Medicines & Health Products',
        city: city || 'Chennai',
        area: 'Nearby',
        rating: 4.5,
        distance: '1.5 km',
        meta: {
          openNow: true,
        },
      },
    ];
  }

  private mockRadiology(city?: string) {
    return [
      {
        id: 'metropolis-scan',
        type: 'RADIOLOGY',
        name: 'Metropolis Scan Centre',
        subtitle: 'X-Ray, CT, MRI',
        city: city || 'Chennai',
        area: 'Adyar',
        rating: 4.6,
        distance: '4.2 km',
        meta: {
          reportTime: 'Same day',
        },
      },
    ];
  }
}
