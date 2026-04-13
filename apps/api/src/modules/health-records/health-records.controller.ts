import { Controller, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { HealthRecordsService } from './health-records.service';
import { JwtAuthGuard } from '@app/common/guards/jwt-auth.guard';

@ApiTags('Health Records')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('health-records')
export class HealthRecordsController {
  constructor(private readonly healthRecordsService: HealthRecordsService) {}
}
