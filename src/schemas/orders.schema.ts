import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Driver } from 'src/drivers/entities/driver.entity';
import { Drivers } from './drivers.schema';


@Schema({ timestamps:true}) // crea createdAt y updatedAt automaticamente
export class Orders{
    
    @Prop({ required: true})
    trackingId: string
    
    @Prop({ required: true})
    name: string
    
    @Prop({ required: true})
    address: string

    @Prop({ required:true})
    size: string;

    @Prop({ required: true})
    status: string; //Pendiente, en camino, entregado

    @Prop({ required: true, type: {lat: Number, lng: Number}, _id: false})
    location: {lat: number , lng: number};
    
    @Prop({ required: false})
    deliveryOrder: number;
    
    @Prop({ required: true, type: mongoose.Schema.Types.ObjectId, ref: 'Drivers'})
    driver: Driver;

}

export const OrdersSchema = SchemaFactory.createForClass(Orders);