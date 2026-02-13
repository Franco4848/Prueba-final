import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, ValidateNested } from 'class-validator'

class LocationDto{
    @IsNumber()
    @IsNotEmpty()
    lat: number;
    
    @IsNumber()
    @IsNotEmpty()
    lng: number;
}

export class CreateOrderDto {
    
    @IsString()
    @IsNotEmpty()
    trackingId: string; 
    
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    address: string;

    @IsString()
    @IsNotEmpty()
    size: string; // S, M, L

    @IsString()
    @IsNotEmpty()
    status: string;

    @ValidateNested()
    @Type(()=> LocationDto)
    @IsNotEmpty()
    location: LocationDto;

    @IsNumber()
    deliveryOrder?: number;

    @IsString()
    @IsNotEmpty()
    driver: string;


}


