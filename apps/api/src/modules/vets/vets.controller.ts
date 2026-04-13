import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { VetsService } from './vets.service';
import { JwtAuthGuard } from '@app/common/guards/jwt-auth.guard';

@ApiTags('Vets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('vets')
export class VetsController {
  constructor(private readonly vetsService: VetsService) {}
}
