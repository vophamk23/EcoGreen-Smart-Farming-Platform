import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { LogsService } from './logs.service';
import { AuthGuard } from '../auth/auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Logs')
@UseGuards(AuthGuard)
@Controller('v1')
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Get('devices/:deviceId/logs')
  @ApiOperation({
    summary: 'Get device operation history',
  })
  async getLogs(
    @Param('deviceId') deviceId: string,
    @Query('limit') limit: string,
  ) {
    const logs = await this.logsService.getLogsByDevice(
      deviceId,
      limit ? parseInt(limit) : 50,
    );

    return {
      message: 'Lấy lịch sử hoạt động thành công',
      data: logs,
    };
  }

  @Get('devices/:deviceId/safety-logs')
  @ApiOperation({
    summary: 'Get pump safety and cooldown protection logs',
  })
  async getSafetyLogs(
    @Param('deviceId') deviceId: string,
    @Query('limit') limit: string,
  ) {
    const logs = await this.logsService.getSafetyLogsByDevice(
      deviceId,
      limit ? parseInt(limit) : 50,
    );

    return {
      message: 'Lấy lịch sử bảo vệ an toàn máy bơm thành công',
      data: logs,
    };
  }
}
