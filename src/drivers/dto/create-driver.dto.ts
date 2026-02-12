import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';



export class CreateDriverDto {

    @IsString()
    @IsNotEmpty()
    name: string

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    vehicle: string;

    @IsBoolean()
    @IsOptional()
    status?: boolean;

}





    // @Prop({ required: true})
    // name: string

    // @Prop({ required:true, unique:true})
    // email: string;

    // @Prop({ required: true})
    // vehicle: string

    // @Prop({ required: true})
    // status: string
