import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';

import { Orders, OrdersSchema } from 'src/schemas/orders.schema';
import { DriversModule } from 'src/drivers/drivers.module';

@Module({
  imports:[MongooseModule.forFeature([{name: Orders.name, schema: OrdersSchema}]), 
  DriversModule,
],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
