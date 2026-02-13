import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Orders } from 'src/schemas/orders.schema';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Orders.name) private orderModel:Model<Orders>){}



  async create(createOrderDto: CreateOrderDto) {
    const newOrder = await this.orderModel.create(createOrderDto)
    return newOrder;
  }

  findAll() {
    return this.orderModel.find().populate('driver');
  }

  findOne(id: string) {
    return this.orderModel.findById(id).populate('driver');
  }

  async update(id: string, updateOrderDto: UpdateOrderDto) {
    const updateOrder =  await this.orderModel.findByIdAndUpdate(id, updateOrderDto, {new:true});
    if(!updateOrderDto){
        throw new NotFoundException(`Order ID ${id} no encontrado`)
       
    }
    return updateOrder
  }

  remove(id: string) {
    return `This action removes a #${id} order`;
  }
}
