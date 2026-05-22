import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InventoryService } from './inventory/inventory.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, InventoryService],
})
export class AppModule {}
