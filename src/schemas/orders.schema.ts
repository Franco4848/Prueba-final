import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';


@Schema({ timestamps:true}) // crea createdAt y updatedAt automaticamente
export class Orders{
    @Prop({ required:true, unique:true})
    _id: string;

    @Prop({ required: true})
    tackingId: string
    
    @Prop({ required: true})
    name: string
    
    @Prop({ required: true})
    addres: string

    @Prop({ required:true})
    size: number;

    @Prop({ required: true})
    status: string; //Pendiente, en camino, entregado

    @Prop({ required: true})
    location: object;
    
    @Prop({ required: true})
    deliveryOrder: number;
    
    @Prop({ required: true})
    driver: string

}

export const OrdersSchema = SchemaFactory.createForClass(Orders);