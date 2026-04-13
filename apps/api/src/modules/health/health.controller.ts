import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import {
  HealthCheckService,
  TypeOrmHealthIndicator,
  DiskHealthIndicator,
  MemoryHealthIndicator,
} from '@nestjs/terminus';
import { ConfigService } from '@nestjs/config';
import { createClient } from 'redis';

@ApiTags('System')
@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: TypeOrmHealthIndicator,
    private disk: DiskHealthIndicator,
    private memory: MemoryHealthIndicator,
    private configService: ConfigService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Health check — DB, Redis, Disk, Memory status' })
  async check() {
    let result: any = { status: 'ok', info: {}, error: {} };
    try {
      result = await this.health.check([
        () => this.db.pingCheck('db'),
        () =>
          this.disk.checkStorage('diskSpace', {
            path: '/',
            thresholdPercent: 0.99,
          }),
        () => this.memory.checkHeap('memory', 300 * 1024 * 1024),
      ]);
    } catch (e: any) {
      result = e.response ?? result;
    }

    // Redis ping using redis v4 client
    let redisStatus = 'UP';
    let redisError: string | undefined;
    try {
      const client = createClient({
        socket: {
          host: this.configService.get<string>('REDIS_HOST', 'localhost'),
          port: this.configService.get<number>('REDIS_PORT', 6379),
        },
      });
      await client.connect();
      await client.ping();
      await client.quit();
    } catch (e: any) {
      redisStatus = 'DOWN';
      redisError = e.message;
    }

    // Map terminus output → actuator-style components
    const components: Record<string, any> = {};
    for (const [key, val] of Object.entries({
      ...result.info,
      ...result.error,
    })) {
      const { status, ...rest } = val as any;
      components[key] = {
        status: status === 'up' ? 'UP' : 'DOWN',
        ...(Object.keys(rest).length ? { details: rest } : {}),
      };
    }
    components['redis'] = {
      status: redisStatus,
      ...(redisError ? { error: redisError } : {}),
    };

    const overallStatus =
      result.status === 'ok' && redisStatus === 'UP' ? 'UP' : 'DOWN';

    return {
      status: overallStatus,
      components,
      timestamp: new Date().toISOString(),
    };
  }
}
