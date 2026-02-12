import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DriversModule } from './drivers/drivers.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: 
    [MongooseModule.forRoot('mongodb://root:rootpassword@localhost:27017/expressgo?authSource=admin'),
    DriversModule,
    OrdersModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
