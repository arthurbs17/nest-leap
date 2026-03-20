import { Module } from '@nestjs/common';
import * as useCases from './application/use-cases';
import * as controllers from './infra/controllers';
import { DatabaseModule } from '@/shared/database/database.module';
import { PrismaProductRepository } from './infra/database/repositories/product.repository';
import { IProductRepository } from './application/repositories';

@Module({
  imports: [DatabaseModule],
  controllers: Object.values(controllers),
  providers: [
    ...Object.values(useCases),
    {
      provide: IProductRepository,
      useClass: PrismaProductRepository,
    },
  ],
})
export class ProductModule {}
