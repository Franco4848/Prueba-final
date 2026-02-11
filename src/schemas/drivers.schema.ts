import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';


@Schema({ timestamps:true}) // crea createdAt y updatedAt automaticamente
export class Drivers{
    @Prop({ required:true, unique:true})
    _id: string;

    @Prop({ required: true})
    name: string

    @Prop({ required:true, unique:true})
    email: string;

    @Prop({ required: true})
    vehicle: string

    @Prop({ required: true})
    status: string

}

export const DriversSchema = SchemaFactory.createForClass(Drivers);