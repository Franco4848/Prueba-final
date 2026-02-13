import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {Drivers} from '../schemas/drivers.schema';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverDto } from './dto/update-driver.dto';

@Injectable()
export class DriversService {
  
  constructor(@InjectModel(Drivers.name) private driverModel: Model<Drivers>){}



  async create(createDriverDto: CreateDriverDto) {
    const newDriver = await this.driverModel.create(createDriverDto)
    return newDriver;
  }

  async findAll() {
    return this.driverModel.find();
  }

  findOne(id: string) {
      return this.driverModel.findById(id);
    }

  

  async update(id: string, updateDriverDto: UpdateDriverDto) {
    const updateDriver = await this.driverModel.findByIdAndUpdate(id, updateDriverDto, {new:true});
    if(!updateDriverDto){
      throw new NotFoundException(`Driver ID ${id} no encontrado`)
    }
    return updateDriver

  }

  remove(id: string) {
    this.driverModel.findByIdAndDelete(id);
    console.log(this.driverModel.find());
    return `This action removes a #${id} driver`;
  }
}
