import { Module } from '@nestjs/common';
import { DriversService } from './drivers.service';
import { DriversController } from './drivers.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Drivers, DriversSchema } from 'src/schemas/drivers.schema';

@Module({
  imports:[MongooseModule.forFeature([{name: Drivers.name, schema: DriversSchema}])],
  controllers: [DriversController,],
  providers: [DriversService],
})
export class DriversModule {}
